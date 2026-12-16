type Option = readonly [string, string];
export type Spec = readonly [key: string, label: string, type?: 'number' | 'long' | 'map' | readonly Option[]];
export type Section = { title: string; fields: Spec[] };

const yesNo = [['sim', 'Sim'], ['nao', 'Não']] as const;
const occupancy = [['nao_afetada', 'Não afetada'], ['urbana', 'Urbana'], ['rural', 'Rural'], ['ambas', 'Urbana e rural']] as const;
const percentages = [['ate_10', 'Até 10%'], ['11_a_30', '11% a 30%'], ['31_a_50', '31% a 50%'], ['mais_50', 'Mais de 50%']] as const;
const states = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'].map(value => [value, value] as const);
const informant: Spec[] = [['nome', 'Nome do responsável'], ['cargo', 'Cargo'], ['telefone', 'Telefone'], ['email', 'E-mail'], ['data_preenchimento', 'Data de preenchimento (AAAA-MM-DD)']];
const uf: Spec = ['uf', 'UF', states];
const cobrade: Spec = ['cobrade', 'COBRADE'];

const people = [['mortos', 'Mortos'], ['feridos', 'Feridos'], ['enfermos', 'Enfermos'], ['desabrigados', 'Desabrigados'], ['desalojados', 'Desalojados'], ['desaparecidos', 'Desaparecidos'], ['outros', 'Outros afetados']] as const;
const installations = [['habitacionais', 'Unidades habitacionais'], ['saude', 'Instalações de saúde'], ['ensino', 'Instalações de ensino'], ['outros_servicos', 'Outros serviços públicos'], ['comunitario', 'Instalações comunitárias'], ['infraestrutura', 'Infraestrutura pública']] as const;
const environmental = [['agua', 'Contaminação da água'], ['ar', 'Poluição do ar'], ['solo', 'Contaminação do solo'], ['hidrico', 'Exaurimento hídrico'], ['incendio', 'Incêndio em APP ou APA']] as const;

export const fideSections: Section[] = [
  { title: 'Identificação', fields: [uf, ['municipio', 'Município'], ['codigo_ibge', 'Código IBGE', 'number'], ['populacao', 'População', 'number'], ['pib_anual', 'PIB anual (R$)', 'number'], ['orcamento_anual', 'Orçamento anual (R$)', 'number'], ['arrecadacao_anual', 'Arrecadação anual (R$)', 'number'], ['receita_mensal', 'Receita corrente líquida mensal (R$)', 'number'], ['receita_anual', 'Receita corrente líquida anual (R$)', 'number']] },
  { title: 'Tipificação e ocorrência', fields: [cobrade, ['dia', 'Dia', 'number'], ['mes', 'Mês', 'number'], ['ano', 'Ano', 'number'], ['horario', 'Horário (HH:MM)']] },
  { title: 'Área afetada', fields: [
    ...['Residencial', 'Comercial', 'Industrial', 'Agrícola', 'Pecuária', 'Extrativismo vegetal', 'Reserva florestal ou APA', 'Mineração', 'Turismo e outras'].map<Spec>(name => ['ocupacao_' + name.toLowerCase().replace(/ /g, '_'), name, occupancy]),
    ['mapa_geojson', 'Mapa das áreas afetadas', 'map'], ['descricao_areas', 'Descrição das áreas', 'long'], ['causas_efeitos', 'Causas e efeitos', 'long'],
  ] },
  { title: 'Danos humanos', fields: [...people.map<Spec>(([key, label]) => ['humanos_' + key, label, 'number']), ['desc_humanos', 'Descrição dos danos humanos', 'long']] },
  ...installations.map<Section>(([key, title]) => ({ title, fields: [['mat_' + key + '_dan', 'Danificadas', 'number'], ['mat_' + key + '_des', 'Destruídas', 'number'], ['mat_' + key + '_val', 'Valor (R$)', 'number']] })),
  { title: 'Danos materiais e ambientais', fields: [['desc_materiais', 'Descrição dos danos materiais', 'long'],
    ...environmental.flatMap<Spec>(([key, label]) => [['amb_' + key + '_sn', label, yesNo], [key === 'incendio' ? 'amb_incendio_area' : 'amb_' + key + '_pop', label + ' (% atingido)', percentages]]),
    ['desc_ambientais', 'Descrição dos danos ambientais', 'long']] },
  { title: 'Prejuízos públicos', fields: [
    ...[['saude', 'Saúde'], ['agua', 'Água'], ['esgoto', 'Esgoto'], ['lixo', 'Lixo'], ['energia', 'Energia'], ['telecom', 'Telecomunicações'], ['transporte', 'Transporte'], ['seguranca', 'Segurança'], ['ensino', 'Ensino']].map<Spec>(([key, label]) => ['prej_pub_' + key, label + ' (R$)', 'number']),
    ['desc_prej_pub', 'Descrição dos prejuízos públicos', 'long']] },
  { title: 'Prejuízos privados', fields: [
    ...[['agricultura', 'Agricultura'], ['pecuaria', 'Pecuária'], ['industria', 'Indústria'], ['comercio', 'Comércio'], ['servicos', 'Serviços']].map<Spec>(([key, label]) => ['prej_priv_' + key, label + ' (R$)', 'number']),
    ['desc_prej_priv', 'Descrição dos prejuízos privados', 'long']] },
  { title: 'Instituição informante', fields: informant },
];

function resources(prefix: string, items: Option[], financial = false): Spec[] {
  return items.flatMap(([key, label]) => [
    [prefix + key + '_sn', label, yesNo],
    [prefix + key + (financial ? '_val' : '_qtd'), label + (financial ? ' (R$)' : ' (quantidade)'), 'number'],
  ]);
}

export const dmateSections: Section[] = [
  { title: 'Caracterização da emergência', fields: [
    ['s1_cap_superada', 'A magnitude do evento superou a capacidade de gestão do município?', yesNo],
    ['s1_cap_comprometida', 'A capacidade de resposta municipal foi comprometida?', yesNo],
    ['s1_prej_causados', 'Os prejuízos foram causados pelo desastre?', yesNo],
    ['s1_prej_separados', 'Os prejuízos públicos e privados foram separados?', yesNo],
    ['s1_informe_resumido', 'Resumo dos danos e prejuízos', 'long'],
  ] },
  { title: 'Histórico do desastre', fields: [['s2_ocorreu_ant', 'Já ocorreu anteriormente?', yesNo], ['s2_ocorre_anual', 'Ocorre anualmente?', yesNo], ['s2_acoes_preventivas', 'Ações preventivas e justificativa', 'long']] },
  { title: 'Capacidade gerencial', fields: [
    ['s3_mapeamento', 'Mapeamento de risco', yesNo], ['s3_orgao_dc', 'Órgão de Defesa Civil', yesNo],
    ['s3_plano_cont', 'Plano de contingência', yesNo], ['s3_recurso_loa', 'Previsão na LOA', yesNo],
    ['s3_inclusao_ppa', 'Inclusão no PPA', yesNo], ['s3_simulados', 'Simulados realizados', yesNo],
    ['s3_apoio_est', 'Apoio estadual', yesNo], ['s3_dificuldades', 'Dificuldades de gestão', 'long'],
  ] },
  { title: 'Recursos humanos', fields: [...resources('s4_hum_', [['ajuda', 'Ajuda humanitária'], ['saude_pub', 'Saúde pública'], ['medica', 'Assistência médica'], ['aval_danos', 'Avaliação de danos'], ['busca', 'Busca e salvamento'], ['outros_hum', 'Outros'], ['comunicacao', 'Comunicação social'], ['reabilitacao', 'Reabilitação'], ['seguranca', 'Segurança pública']]), ['s4_desc_humanos', 'Descrição', 'long']] },
  { title: 'Recursos materiais', fields: [...resources('s4_mat_', [['agua', 'Água, alimentos e medicamentos'], ['maquinas', 'Equipamentos e máquinas'], ['transportes', 'Transportes'], ['limpeza', 'Material de limpeza'], ['uso_pessoal', 'Material de uso pessoal'], ['outros_mat', 'Outros']]), ['s4_desc_materiais', 'Descrição', 'long']] },
  { title: 'Recursos financeiros', fields: [...resources('s4_fin_', [['mun', 'Fonte municipal'], ['extra_mun', 'Fonte extra municipal'], ['doacoes', 'Doações'], ['outras', 'Outras fontes']], true), ['s4_desc_financeiros', 'Descrição', 'long']] },
  { title: 'Instituição informante', fields: informant },
];

const requestTypes = ['Recursos para Ações de Assistência', 'Restabelecimento de Serviços Essenciais', 'Reconstrução'].map(value => [value, value] as const);
export const requestSections: Section[] = [
  { title: 'Identificação', fields: [uf, cobrade, ['data_ocorrencia', 'Data da ocorrência (AAAA-MM-DD)'], ['tipo_solicitacao', 'Tipo de solicitação', requestTypes]] },
  { title: 'População afetada', fields: [['humanos_desabrigados', 'Desabrigados', 'number'], ['humanos_desalojados', 'Desalojados', 'number'], ['humanos_afetados', 'Afetados', 'number'], ['municipios_contemplados', 'Municípios contemplados', 'long']] },
  { title: 'Meta', fields: [['meta_titulo', 'Título da meta'], ['meta_descricao', 'Descrição da meta', 'long'], ['meta_pessoas', 'Pessoas beneficiadas', 'number'], ['meta_periodo', 'Período', 'number']] },
];

const units = ['UNIDADES','KITS','LITROS','KG','TON','CAIXAS'].map(value => [value, value] as const);
export const itemFields: Spec[] = [['descricao', 'Descrição'], ['quantidade', 'Quantidade', 'number'], ['unidade', 'Unidade', units], ['periodo', 'Período', 'number'], ['valor_unitario', 'Valor unitário (R$)', 'number']];
