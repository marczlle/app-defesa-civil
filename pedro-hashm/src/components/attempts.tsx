import { useCallback, useState } from 'react';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import * as Print from 'expo-print';
import { Text, View } from 'react-native';
import AreaMap from './area-map';
import { simulatorEdit } from './simulator';
import { Action, Card, Field, Notice, Screen, confirm, ui } from './ui';
import { api, message } from '@/services/api';
import { useResource } from '@/services/use-resource';
import type { AuthSession } from '@/services/auth';
import { attemptKind, errorFeedback, record, type Attempt, type AttemptStatus } from '@/services/forms';
import { fideSections, dmateSections, requestSections, itemFields, type Section } from '@/services/form-fields';
import { adaptarFideParaPlano } from '@/services/fide-adapter';

const statusLabels: Record<AttemptStatus, string> = {
  INICIADO: 'Em andamento', FINALIZADO: 'Aprovado', ERRO: 'Correção solicitada',
};

function date(value?: string | null) {
  return value ? new Date(value).toLocaleString('pt-BR') : '—';
}

export function AttemptList({ supervisor = false }: { supervisor?: boolean }) {
  const attempts = useResource<Attempt[]>(supervisor ? '/tentativas/supervisor' : '/tentativas');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<AttemptStatus | ''>('');
  const [form, setForm] = useState('');
  const { reload } = attempts;
  useFocusEffect(useCallback(() => { reload(); }, [reload]));
  const terms = query.trim().toLowerCase();
  const rows = attempts.data?.filter(item => {
    const description = [item.formulario.titulo, item.usuario?.nome, item.usuario?.email, item.id].join(' ').toLowerCase();
    return description.includes(terms) && (!status || item.status === status)
      && (!form || attemptKind(item) === form);
  });
  return <Screen title={supervisor ? 'Respostas dos alunos' : 'Minhas respostas'}>
    <Field label="Buscar resposta" value={query} onChangeText={setQuery} />
    {supervisor && <View style={ui.row}>{[['','Todos os formulários'], ['fide-dmate','FIDE e DMATE'], ['solicitar-recursos','Solicitação de recursos']].map(([key, label]) => <Action key={key} title={(form === key ? '✓ ' : '') + label} onPress={() => setForm(key)} />)}</View>}
    <View style={ui.row}>
      <Action title={status ? 'Todos' : '✓ Todos'} onPress={() => setStatus('')} />
      {(Object.keys(statusLabels) as AttemptStatus[]).map(key => <Action key={key} title={(status === key ? '✓ ' : '') + statusLabels[key]} onPress={() => setStatus(key)} />)}
    </View>
    <Notice busy={attempts.busy} error={attempts.error} />
    {!!attempts.error && <Action title="Tentar novamente" onPress={attempts.reload} />}
    {rows?.length === 0 && <Text style={ui.text}>Nenhuma resposta encontrada.</Text>}
    {rows?.map(item => <Card key={item.id}>
      <Text style={ui.heading}>{item.formulario.titulo}</Text>
      <Text style={ui.text}>#{item.id} • {statusLabels[item.status]} • {date(item.iniciado_em)}</Text>
      {supervisor && item.usuario && <Text style={ui.text}>{item.usuario.nome} • {item.usuario.email}</Text>}
      {item.status === 'ERRO' && !!item.erros && <Text style={ui.error}>{errorFeedback(item.erros)}</Text>}
      <Action title="Abrir resposta" onPress={() => router.push({ pathname: '/tentativa/[id]', params: { id: item.id, supervisor: supervisor ? '1' : '' } })} />
    </Card>)}
  </Screen>;
}

type Group = { title: string; rows: { label: string; value: string }[] };

function display(value: unknown): string {
  if (value === null || value === undefined || value === '') return '';
  if (typeof value === 'boolean') return value ? 'Sim' : 'Não';
  if (Array.isArray(value)) return value.map(display).filter(Boolean).join('\n');
  if (typeof value === 'object') return Object.entries(value).filter(([, item]) => !!display(item))
    .map(([key, item]) => key.replace(/_/g, ' ') + ': ' + display(item)).join('\n');
  return String(value);
}

function groups(sections: Section[], value: unknown): Group[] {
  const answers = record(value);
  const known = new Set([...sections.flatMap(section => section.fields.map(([key]) => key)), 'mapa_geojson', 'itens_meta', 'id']);
  const result = sections.map(section => ({ title: section.title, rows: section.fields.flatMap(([key, label, type]) => {
    const answer = answers[key];
    if (type === 'map' || !display(answer)) return [];
    const option = typeof type === 'object' ? type.find(([id]) => id === answer) : undefined;
    return [{ label, value: option?.[1] ?? display(answer) }];
  }) }));
  const others = Object.entries(answers).filter(([key, answer]) => !known.has(key) && !!display(answer));
  if (others.length) result.push({ title: 'Dados complementares', rows: others.map(([key, answer]) => ({ label: key.replace(/_/g, ' '), value: display(answer) })) });
  return result.filter(section => section.rows.length);
}

function answerGroups(attempt: Attempt) {
  const answers = record(attempt.respostas);
  if (attemptKind(attempt) === 'solicitar-recursos') {
    const request = record(answers.solicitacao_recursos ?? answers);
    let items = request.itens_meta;
    if (typeof items === 'string') {
      try { items = JSON.parse(items); } catch { items = []; }
    }
    return [...groups(requestSections, request), ...(Array.isArray(items) ? items.flatMap((item, index) =>
      groups([{ title: 'Item ' + (index + 1), fields: itemFields }], item)) : [])];
  }
  const fide = record(answers.fide ?? (answers.identificacao ? answers : null));
  const dmate = record(answers.dmate ?? (answers.caracterizacao_emergencia ? answers : null));
  if (Object.keys(fide).length || Object.keys(dmate).length) return [
    ...groups(fideSections, Object.keys(fide).length ? adaptarFideParaPlano(fide) : fide).map(group => ({ ...group, title: 'FIDE • ' + group.title })),
    ...groups(dmateSections, dmate).map(group => ({ ...group, title: 'DMATE • ' + group.title })),
  ];
  return groups([], answers);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character] ?? '');
}

function printHtml(attempt: Attempt, sections: Group[], map: unknown) {
  const feedback = errorFeedback(attempt.erros);
  return '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:Arial,sans-serif;color:#17365b;margin:32px}h2{font-size:17px;border-bottom:1px solid #ccc}dt{font-weight:bold}dd{margin:4px 0 12px;white-space:pre-wrap;overflow-wrap:anywhere}dl{break-inside:avoid}</style></head><body>' +
    '<h1>' + escapeHtml(attempt.formulario.titulo) + '</h1><p>Defesa Civil • Resposta #' + attempt.id + ' • ' + escapeHtml(statusLabels[attempt.status]) + '</p>' +
    '<p>' + escapeHtml((attempt.usuario?.nome ?? '') + ' ' + date(attempt.iniciado_em)) + '</p>' +
    (feedback ? '<p>' + escapeHtml(feedback) + '</p>' : '') +
    sections.map(section => '<h2>' + escapeHtml(section.title) + '</h2>' + section.rows.map(row =>
      '<dl><dt>' + escapeHtml(row.label) + '</dt><dd>' + escapeHtml(row.value) + '</dd></dl>').join('')).join('') +
    (map ? '<h2>Áreas afetadas (GeoJSON)</h2><dd>' + escapeHtml(JSON.stringify(record(map))) + '</dd>' : '') + '</body></html>';
}

export function AttemptDetail({ printing = false }: { printing?: boolean }) {
  const { id, supervisor } = useLocalSearchParams<{ id: string; supervisor?: string }>();
  const profile = useResource<{ usuario: AuthSession['usuario'] }>(supervisor === '1' ? '/auth/me' : null);
  const canReview = supervisor === '1' && profile.data?.usuario.cargo === 'ADMIN';
  const path = '/tentativas/' + encodeURIComponent(id);
  const result = useResource<Attempt>(path);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const item = result.data;
  const kind = item ? attemptKind(item) : null;
  const sections = item ? answerGroups(item) : [];
  const answers = record(item?.respostas);
  const fide = record(answers.fide ?? answers);
  const map = fide.mapa_geojson ?? record(fide.areaPopulacaoAfetada).mapa_selecao;

  async function act(action: () => Promise<void>) {
    setBusy(true); setError('');
    try { await action(); }
    catch (failure) { setError(message(failure)); }
    finally { setBusy(false); }
  }

  function review(status: 'FINALIZADO' | 'ERRO') {
    if (status === 'ERRO' && !feedback.trim()) { setError('Descreva o que o aluno precisa corrigir.'); return; }
    void act(async () => {
      await api(path, { method: 'PUT', body: { status, erros: status === 'ERRO' ? feedback.trim() : null } });
      setFeedback(''); result.reload();
    });
  }
  const { reload } = result;
  useFocusEffect(useCallback(() => { reload(); }, [reload]));

  return <Screen title={printing ? 'Imprimir resposta' : item?.formulario.titulo ?? 'Resposta'}>
    <Notice busy={busy || result.busy} error={error || result.error || profile.error} />
    {!!result.error && <Action title="Tentar novamente" onPress={result.reload} />}
    {item && <>
      <Card>
        <Text style={ui.heading}>{item.formulario.titulo}</Text>
        <Text style={ui.text}>#{item.id} • {statusLabels[item.status]} • {date(item.iniciado_em)}</Text>
        {item.usuario && <Text style={ui.text}>{item.usuario.nome}</Text>}
        {!!item.finalizado_em && <Text style={ui.text}>Finalizado em {date(item.finalizado_em)}</Text>}
        {!!item.erros && <Text style={ui.error}>{errorFeedback(item.erros)}</Text>}
        {printing ? <Action title="Imprimir ou salvar como PDF" disabled={busy} onPress={() => void act(() => Print.printAsync({ html: printHtml(item, sections, map) }))} />
          : <Action title="Abrir impressão" onPress={() => router.push({ pathname: '/imprimir/[id]', params: { id } })} />}
        {!printing && supervisor !== '1' && item.status !== 'FINALIZADO' && kind && <Action title="Editar formulário" onPress={() => router.push(simulatorEdit(kind, item.id))} />}
      </Card>
      {!!map && <Card><AreaMap value={map} /></Card>}
      {sections.length === 0 && <Text style={ui.text}>Sem respostas preenchidas.</Text>}
      {sections.map((section, index) => <Card key={section.title + index}>
        <Text style={ui.heading}>{section.title}</Text>
        {section.rows.map((row, index) => <View key={row.label + index}><Text style={ui.heading}>{row.label}</Text><Text selectable style={ui.text}>{row.value}</Text></View>)}
      </Card>)}
      {!printing && canReview && <Card>
        <Field label="Orientação para correção" multiline value={feedback} onChangeText={setFeedback} />
        <Notice error={error} />
        <Action title="Solicitar correção" disabled={busy} onPress={() => review('ERRO')} />
        <Action title="Aprovar resposta" disabled={busy} onPress={() => confirm('Aprovar resposta', 'Confirme a conclusão da avaliação.', () => review('FINALIZADO'))} />
      </Card>}
    </>}
  </Screen>;
}
