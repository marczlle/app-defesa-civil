import { Redirect, Stack } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import { Action, Notice, Screen } from '@/components/ui';
import { api, ApiError, message } from '@/services/api';
import { TOKEN_STORAGE_KEY } from '@/services/auth';

export default function PanelLayout() {
  const [state, setState] = useState<'loading' | 'login' | 'ready'>('loading');
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    async function restore() {
      try {
        const token = await SecureStore.getItemAsync(TOKEN_STORAGE_KEY);
        if (token) await api('/auth/me');
        if (active) setState(token ? 'ready' : 'login');
      } catch (failure) {
        if (!active) return;
        if (failure instanceof ApiError && failure.status === 401) setState('login');
        else setError(message(failure));
      }
    }
    void restore();
    return () => { active = false; };
  }, [retry]);

  if (state === 'login') return <Redirect href="/" />;
  if (state === 'loading') return <Screen title="Defesa Civil"><Notice busy={!error} error={error} />{!!error && <>
    <Action title="Tentar novamente" onPress={() => { setError(''); setRetry(value => value + 1); }} />
    <Action title="Voltar ao login" onPress={() => setState('login')} />
  </>}</Screen>;
  return <Stack screenOptions={{ headerBackTitle: 'Voltar' }}><Stack.Screen name="painel" options={{ title: 'Defesa Civil' }} /></Stack>;
}
