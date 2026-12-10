import { useEffect, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { Text } from 'react-native';
import { Action, Card, Field, Notice, Screen, ui } from '@/components/ui';
import { api, message } from '@/services/api';
import { API_URL_STORAGE_KEY, normalizeApiUrl } from '@/services/auth';

export default function AccountForm({ mode }: { mode: 'forgot' | 'reset' | 'register' }) {
  const params = useLocalSearchParams<{ token?: string }>();
  const [token, setToken] = useState(params.token ?? '');
  const [url, setUrl] = useState(process.env.EXPO_PUBLIC_API_URL ?? '');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    SecureStore.getItemAsync(API_URL_STORAGE_KEY).then(saved => { if (saved) setUrl(saved); }).catch(() => undefined);
  }, []);

  async function submit() {
    setBusy(true);
    setError('');
    setResult('');
    try {
      const base = normalizeApiUrl(url);
      const code = token.trim();
      if (mode !== 'forgot' && !code) throw new Error('Informe o token recebido.');
      if (mode !== 'forgot' && (!password || password !== confirmation)) throw new Error('Preencha e confirme a mesma senha.');
      if (mode !== 'reset' && !email.trim()) throw new Error('Informe o e-mail.');
      if (mode === 'register' && !name.trim()) throw new Error('Informe o nome.');
      const path = mode === 'register' ? '/auth/registrar' : mode === 'reset' ? '/auth/reset-password' : '/auth/forgot-password';
      const body = mode === 'register' ? { token: code, nome: name.trim(), email: email.trim(), senha: password }
        : mode === 'reset' ? { token: code, nova_senha: password } : { email: email.trim() };
      const response = await api<{ message?: string }>(path, { method: 'POST', body, url: base });
      await SecureStore.setItemAsync(API_URL_STORAGE_KEY, base);
      setResult(response?.message || (mode === 'forgot' ? 'Solicitação enviada. Confira as instruções de recuperação.' : 'Operação concluída. Você já pode entrar.'));
      setPassword('');
      setConfirmation('');
    } catch (failure) { setError(message(failure)); }
    finally { setBusy(false); }
  }

  const title = { forgot: 'Recuperar senha', reset: 'Redefinir senha', register: 'Cadastro por convite' }[mode];
  return <Screen title={title}><Card>
    <Field label="URL do backend" value={url} onChangeText={setUrl} autoCapitalize="none" keyboardType="url" />
    {mode !== 'forgot' && <Field label="Token" value={token} onChangeText={value => setToken(value.includes('token=') ? value.split('token=')[1].split('&')[0] : value)} autoCapitalize="none" />}
    {mode === 'register' && <Field label="Nome" value={name} onChangeText={setName} />}
    {mode !== 'reset' && <Field label="E-mail" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />}
    {mode !== 'forgot' && <>
      <Field label="Nova senha" value={password} onChangeText={setPassword} secureTextEntry />
      <Field label="Confirmar senha" value={confirmation} onChangeText={setConfirmation} secureTextEntry />
    </>}
    <Notice busy={busy} error={error} />
    {!!result && <Text accessibilityRole="alert" style={ui.text}>{result}</Text>}
    <Action title="Enviar" disabled={busy} onPress={() => void submit()} />
    {mode === 'forgot' && <Action title="Já tenho um token" onPress={() => router.push('/reset-password')} />}
    <Action title="Voltar ao login" onPress={() => router.replace('/')} />
  </Card></Screen>;
}
