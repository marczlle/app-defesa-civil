import * as SecureStore from 'expo-secure-store';
import { API_URL_STORAGE_KEY, TOKEN_STORAGE_KEY, normalizeApiUrl } from './auth';

export async function api<T>(path: string, options: { method?: string; body?: unknown; url?: string } = {}): Promise<T> {
  const base = normalizeApiUrl(options.url ?? (await SecureStore.getItemAsync(API_URL_STORAGE_KEY)) ?? process.env.EXPO_PUBLIC_API_URL ?? '');
  const token = options.url ? null : await SecureStore.getItemAsync(TOKEN_STORAGE_KEY);
  const headers: Record<string, string> = { 'ngrok-skip-browser-warning': 'true', Accept: 'application/json' };
  if (token) headers.Authorization = 'Bearer ' + token;
  if (options.body !== undefined) headers['Content-Type'] = 'application/json';
  const response = await fetch(base + path, {
    method: options.method,
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new ApiError(data?.error || data?.message || 'Erro na API (' + response.status + ').', response.status);
  return data as T;
}

export class ApiError extends Error {
  constructor(message: string, public status: number) { super(message); }
}

export function message(error: unknown) {
  return error instanceof Error ? error.message : 'Não foi possível concluir a operação.';
}
