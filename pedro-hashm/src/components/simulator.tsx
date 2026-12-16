import { useState } from 'react';
import { router, useLocalSearchParams, type Href } from 'expo-router';
import { Alert, Text, View } from 'react-native';
import { Action, Card, Field, Notice, Screen, ui } from './ui';
import AreaMap from './area-map';
import { api, message } from '@/services/api';
import { useResource } from '@/services/use-resource';
import { LISTA_COBRADE } from '@/services/cobrade';
import { adaptarFideParaPlano } from '@/services/fide-adapter';
import { fideSections, dmateSections, requestSections, itemFields, type Spec } from '@/services/form-fields';
import { record, formKind, errorFeedback, type Answers, type Attempt, type Form, type SimulatorKind } from '@/services/forms';
import { validarFide, validarRecursos } from '@/services/form-validation';
import type { AuthSession } from '@/services/auth';

export const simulatorRoutes = {
  'fide-dmate': '/simulador/fide-dmate',
  'solicitar-recursos': '/simulador/solicitar-recursos',
} as const;
const titles = { 'fide-dmate': 'FIDE e DMATE', 'solicitar-recursos': 'Solicitação de recursos' };

export function SimulatorHome() {
  return <Screen title="Simulador de ocorrências">
    {(Object.keys(titles) as SimulatorKind[]).map(kind => <Card key={kind}>
      <Text style={ui.heading}>{titles[kind]}</Text>
      <Action title="Abrir formulário" onPress={() => router.push(simulatorRoutes[kind])} />
    </Card>)}
  </Screen>;
}

function answerText(value: unknown) {
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  return typeof value === 'boolean' ? value ? 'sim' : 'nao' : '';
}

function Input({ field, value, change, error }: { field: Spec; value: unknown; change: (value: unknown) => void; error?: string }) {
  const [expanded, setExpanded] = useState(false);
  const [search, setSearch] = useState('');
  const [key, label, type] = field;
  const options = key === 'cobrade' ? LISTA_COBRADE.map(item => [item.id, item.id + ' — ' + item.nome] as const)
    : typeof type === 'object' ? type : null;
  const text = answerText(value);
  if (type === 'map') return <AreaMap value={value} onChange={change} />;
  if (options) {
    const selected = options.find(([id]) => id === text)?.[1] ?? text;
    const filtered = options.filter(([, name]) => name.toLowerCase().includes(search.trim().toLowerCase()));
    return <View style={{ gap: 6 }}>
      <Text style={ui.heading}>{label}</Text>
      <Action title={selected || 'Selecionar ' + label} onPress={() => setExpanded(!expanded)} />
      {expanded && <>
        {options.length > 10 && <Field label="Buscar opção" value={search} onChangeText={setSearch} />}
        {filtered.map(([id, name]) => <Action key={id} title={(id === text ? '✓ ' : '') + name} onPress={() => { change(id); setExpanded(false); setSearch(''); }} />)}
        {filtered.length === 0 && <Text style={ui.text}>Nenhuma opção encontrada.</Text>}
        <Action title="Limpar seleção" onPress={() => { change(''); setExpanded(false); setSearch(''); }} />
      </>}
      <Notice error={error} />
    </View>;
  }
  return <View style={{ gap: 3 }}><Field label={label} value={text} multiline={type === 'long'}
    keyboardType={type === 'number' ? 'decimal-pad' : 'default'} onChangeText={change} /><Notice error={error} /></View>;
}

function existingResourceItems(value: unknown): Answers[] {
  let items = value;
  if (typeof value === 'string') {
    try { items = JSON.parse(value); } catch { return []; }
  }
  return Array.isArray(items) ? items.map(record) : [];
}

function dmateValues(data: Answers): Answers {
  const sections = [
    ['caracterizacao_emergencia', { capacidade_superada: 's1_cap_superada', capacidade_resposta_comprometida: 's1_cap_comprometida', prejuizos_causados_desastre: 's1_prej_causados', prejuizos_separados: 's1_prej_separados', informe_resumido: 's1_informe_resumido' }],
    ['informacoes_desastre', { evento_ocorreu_anteriormente: 's2_ocorreu_ant', evento_anual: 's2_ocorre_anual', acoes_preventivas_justificativa: 's2_acoes_preventivas' }],
    ['capacidade_gerencial', { mapeamento_areas: 's3_mapeamento', orgao_defesa_civil: 's3_orgao_dc', plano_contingencia: 's3_plano_cont', previsao_loa: 's3_recurso_loa', inclusao_ppa: 's3_inclusao_ppa', simulados_realizados: 's3_simulados', apoio_estadual: 's3_apoio_est', dificuldades_gestao: 's3_dificuldades' }],
  ] as const;
  const flat = { ...data };
  for (const [section, keys] of sections) {
    const source = record(data[section]);
    for (const [key, target] of Object.entries(keys)) if (flat[target] === undefined && source[key] !== undefined) flat[target] = source[key];
  }
  const actions = record(data.medidas_acoes);
  const resources = [
    ['humanos', 'hum', { ajuda_humanitaria: 'ajuda', apoio_saude_publica: 'saude_pub', assistencia_medica: 'medica', avaliacao_danos: 'aval_danos', busca_resgate_salvamento: 'busca', outros: 'outros_hum', comunicacao_social: 'comunicacao', reabilitacao_cenarios: 'reabilitacao', seguranca_publica: 'seguranca' }],
    ['materiais', 'mat', { agua_alimentos_medicamentos: 'agua', equipamentos_maquinas: 'maquinas', transportes: 'transportes', material_limpeza: 'limpeza', material_uso_pessoal: 'uso_pessoal', outros: 'outros_mat' }],
    ['financeiros', 'fin', { fonte_municipal: 'mun', fonte_extra_municipal: 'extra_mun', doacoes: 'doacoes', outras_fontes: 'outras' }],
  ] as const;
  for (const [category, group, keys] of resources) {
    const source = record(actions['recursos_' + category]);
    const items = record(source.itens ?? source);
    if (source.descricao !== undefined) flat['s4_desc_' + category] ??= source.descricao;
    for (const [key, target] of Object.entries(keys)) {
      const item = record(items[key]);
      const prefix = 's4_' + group + '_' + target;
      if (item.informado !== undefined) flat[prefix + '_sn'] ??= item.informado;
      if (group === 'fin' && item.valor !== undefined) flat[prefix + '_val'] ??= item.valor;
      if (group !== 'fin' && item.quantidade !== undefined) flat[prefix + '_qtd'] ??= item.quantidade;
    }
  }
  return flat;
}

function parseNumber(value: unknown) {
  return Number(String(value ?? '').replace(',', '.')) || 0;
}

function FormEditor({ kind, attempt, formId, canSave }: { kind: SimulatorKind; attempt?: Attempt; formId?: number; canSave: boolean }) {
  const isResources = kind === 'solicitar-recursos';
  const initial = record(attempt?.respostas);
  const fideRoot = record(initial.fide ?? (initial.identificacao ? initial : null));
  const [fide, setFide] = useState<Answers>(() => {
    const area = record(fideRoot.areaPopulacaoAfetada);
    const informant = record(fideRoot.instituicaoInformante);
    return { ...fideRoot, ...adaptarFideParaPlano(fideRoot),
      receita_mensal: fideRoot.receita_mensal ?? record(fideRoot.identificacao).receitaCorrenteLiquidaMensal,
      receita_anual: fideRoot.receita_anual ?? record(fideRoot.identificacao).receitaCorrenteLiquidaAnual,
      mapa_geojson: fideRoot.mapa_geojson ?? area.mapa_selecao, nome: fideRoot.nome ?? informant.nomeResponsavel,
      cargo: fideRoot.cargo ?? informant.cargo, telefone: fideRoot.telefone ?? informant.telefone,
      email: fideRoot.email ?? informant.email, data_preenchimento: fideRoot.data_preenchimento ?? informant.dataPreenchimento };
  });
  const [dmate, setDmate] = useState<Answers>(() => dmateValues(record(initial.dmate ?? (initial.caracterizacao_emergencia ? initial : null))));
  const [resources, setResources] = useState<Answers>(() => record(initial.solicitacao_recursos ?? (isResources ? initial : null)));
  const [items, setItems] = useState<Answers[]>(() => {
    const saved = existingResourceItems(resources.itens_meta);
    return saved.length ? saved : [{ id: '1', unidade: 'UNIDADES' }];
  });
  const [tab, setTab] = useState<'FIDE' | 'DMATE'>('FIDE');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [savedId, setSavedId] = useState(attempt?.id);

  const sections = isResources ? requestSections : tab === 'FIDE' ? fideSections : dmateSections;
  const values = isResources ? resources : tab === 'FIDE' ? fide : dmate;
  const setValues = isResources ? setResources : tab === 'FIDE' ? setFide : setDmate;

  async function save(draft: boolean) {
    setError('');
    if (!formId) { setError('Formulário indisponível no catálogo da API.'); return; }
    const validation = draft ? {} : isResources ? validarRecursos(resources) : validarFide(fide);
    setErrors(validation);
    if (Object.keys(validation).length) {
      if (!isResources) setTab('FIDE');
      Alert.alert('Revise o formulário', Object.values(validation).join('\n'));
      return;
    }
    setBusy(true);
    try {
      const respostas = isResources ? { ...initial, solicitacao_recursos: { ...resources, itens_meta: items } } : { ...initial, fide, dmate };
      const saved = await api<Attempt>(savedId ? '/tentativas/' + savedId : '/tentativas', {
        method: savedId ? 'PUT' : 'POST', body: { formulario_id: formId, respostas, status: 'INICIADO', erros: null },
      });
      setSavedId(saved.id);
      Alert.alert(draft ? 'Rascunho salvo' : 'Formulário enviado', undefined, [{ text: 'OK', onPress: () => router.back() }]);
    } catch (failure) { setError(message(failure)); }
    finally { setBusy(false); }
  }

  return <Screen title={titles[kind]}>
    {attempt?.status === 'ERRO' && <Card><Text style={ui.heading}>Solicitação de correção</Text><Text style={ui.text}>{errorFeedback(attempt.erros)}</Text></Card>}
    {!isResources && <View style={ui.row}>
      {(['FIDE', 'DMATE'] as const).map(value => <Action key={value} title={(value === tab ? '✓ ' : '') + value} onPress={() => setTab(value)} />)}
    </View>}
    {sections.map(section => <Card key={tab + section.title}><Text style={ui.heading}>{section.title}</Text>
      {section.fields.map(field => <Input key={field[0]} field={field} value={values[field[0]]} error={tab === 'FIDE' ? errors[field[0]] : undefined}
        change={value => {
          setValues(current => ({ ...current, [field[0]]: value, ...(field[0] === 'cobrade' ? { denominacao: LISTA_COBRADE.find(item => item.id === value)?.nome } : {}) }));
          setErrors(current => ({ ...current, [field[0]]: '' }));
        }} />)}
    </Card>)}
    {isResources && <>
      {items.map((item, index) => <Card key={String(item.id ?? index)}>
        <Text style={ui.heading}>Item {index + 1}</Text>
        {itemFields.map(field => <Input key={field[0]} field={field} value={item[field[0]]} change={value =>
          setItems(current => current.map((entry, row) => row === index ? { ...entry, [field[0]]: value } : entry))} />)}
        <Text style={ui.text}>Subtotal: {(parseNumber(item.quantidade) * parseNumber(item.valor_unitario)).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</Text>
        <Action title="Remover item" disabled={items.length === 1} danger onPress={() => setItems(current => current.filter((_, row) => row !== index))} />
      </Card>)}
      <Action title="Adicionar item" onPress={() => setItems(current => [...current, { id: Date.now().toString(), unidade: 'UNIDADES', periodo: resources.meta_periodo }])} />
      <Text style={ui.heading}>Total: {items.reduce((total, item) => total + parseNumber(item.quantidade) * parseNumber(item.valor_unitario), 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</Text>
    </>}
    <Notice busy={busy} error={error} />
    {canSave ? <>
      <Action title="Salvar rascunho" disabled={busy} onPress={() => void save(true)} />
      <Action title="Enviar para avaliação" disabled={busy} onPress={() => void save(false)} />
    </> : <Text style={ui.text}>O envio está disponível para alunos.</Text>}
  </Screen>;
}

export function Simulator({ kind }: { kind: SimulatorKind }) {
  const { edit } = useLocalSearchParams<{ edit?: string }>();
  const attempt = useResource<Attempt>(edit ? '/tentativas/' + encodeURIComponent(edit) : null);
  const catalog = useResource<Form[]>(edit ? null : '/formularios');
  const profile = useResource<{ usuario: AuthSession['usuario'] }>('/auth/me');
  const form = catalog.data?.find(item => item.ativo && formKind(item) === kind && (kind !== 'fide-dmate' || /FIDE/i.test(item.titulo)));
  const busy = attempt.busy || catalog.busy || profile.busy;
  const error = attempt.error || catalog.error || profile.error;
  if (busy || error || (edit && !attempt.data)) return <Screen title={titles[kind]}><Notice busy={busy} error={error} />
    {!!error && <Action title="Tentar novamente" onPress={() => { attempt.reload(); catalog.reload(); profile.reload(); }} />}
  </Screen>;
  return <FormEditor key={edit ?? 'novo'} kind={kind} attempt={attempt.data} formId={attempt.data?.formulario_id ?? form?.id}
    canSave={profile.data?.usuario.cargo === 'ALUNO' && attempt.data?.status !== 'FINALIZADO'} />;
}

export function simulatorEdit(kind: SimulatorKind, id: number): Href {
  return { pathname: simulatorRoutes[kind], params: { edit: id } };
}
