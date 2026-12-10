export const API_URL_STORAGE_KEY = 'defesa-civil.api-url';
export const TOKEN_STORAGE_KEY = 'defesa-civil.token';

type ApiError = {
  error?: string;
  message?: string;
};

export type AuthSession = {
  token: string;
  expira_em: string;
  usuario: {
    id: number;
    nome: string;
    email: string;
    cargo: string;
    ativo: boolean;
    criado_em: string;
  };
};

type AuthenticateInput = {
  apiUrl: string;
  email: string;
  password: string;
  recaptchaToken: string;
};

export function normalizeApiUrl(value: string) {
  const trimmedValue = value.trim();
  if (!trimmedValue) throw new Error('Informe a URL pública do backend (ngrok).');

  const withProtocol = /^https?:\/\//i.test(trimmedValue)
    ? trimmedValue
    : `https://${trimmedValue}`;

  let url: URL;
  try {
    url = new URL(withProtocol);
  } catch {
    throw new Error('A URL do backend não é válida. Cole o endereço HTTPS do ngrok.');
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('A URL precisa começar com http:// ou https://.');
  }

  return url.toString().replace(/\/+$/, '');
}

export async function authenticate({
  apiUrl,
  email,
  password,
  recaptchaToken,
}: AuthenticateInput): Promise<AuthSession> {
  const response = await fetch(`${apiUrl}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': 'true',
    },
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      senha: password,
      recaptcha_token: recaptchaToken,
    }),
  });

  const payload = (await response.json().catch(() => null)) as
    | (AuthSession & ApiError)
    | ApiError
    | null;

  if (!response.ok) {
    throw new Error(payload?.error || payload?.message || 'Email ou senha inválidos.');
  }

  if (!payload || !('token' in payload) || !payload.token) {
    throw new Error('O backend respondeu sem uma sessão válida.');
  }

  return payload;
}
