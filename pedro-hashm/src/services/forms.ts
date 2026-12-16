export type Answers = Record<string, unknown>;
export type AttemptStatus = 'INICIADO' | 'FINALIZADO' | 'ERRO';
export type Attempt = {
  id: number;
  formulario_id: number;
  formulario: { id: number; titulo: string };
  usuario?: { nome: string; email: string; ordem?: { id: number; nome: string }; ordem_id?: number };
  status: AttemptStatus;
  respostas: unknown;
  erros: unknown;
  iniciado_em: string;
  finalizado_em?: string | null;
};

export type Form = { id: number; titulo: string; ativo: boolean; estrutura?: unknown };
export type SimulatorKind = 'fide-dmate' | 'solicitar-recursos';

export function record(value: unknown): Answers {
  if (typeof value === 'string') {
    try { return record(JSON.parse(value)); } catch { return {}; }
  }
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Answers : {};
}

export function formKind(form: Pick<Form, 'titulo' | 'estrutura'>): SimulatorKind | null {
  const label = (String(record(form.estrutura).documento ?? '') + ' ' + form.titulo).toUpperCase();
  if (label.includes('RECURSOS')) return 'solicitar-recursos';
  if (label.includes('FIDE') || label.includes('DMATE')) return 'fide-dmate';
  return null;
}

export function attemptKind(attempt: Attempt): SimulatorKind | null {
  const answers = record(attempt.respostas);
  return answers.solicitacao_recursos ? 'solicitar-recursos' : formKind(attempt.formulario);
}

export function errorFeedback(value: unknown): string {
  if (!value) return '';
  if (typeof value === 'string' && !Object.keys(record(value)).length) return value;
  const feedback = record(value);
  return Object.entries(feedback).map(([key, item]) => ['mensagem', 'feedback', 'observacao'].includes(key) ? String(item) : key + ': ' + String(item)).join('\n');
}
