import { router, useSitemap, type Href } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { Text } from 'react-native';
import { Action, Card, Notice, Screen, ui } from '@/components/ui';
import { TOKEN_STORAGE_KEY, type AuthSession } from '@/services/auth';
import { useResource } from '@/services/use-resource';

const menu = [
  { href: '/comunicados', title: 'Comunicados' },
  { href: '/simulador', title: 'Simulador de ocorrências' },
  { href: '/minhas-respostas', title: 'Minhas respostas', role: 'ALUNO' },
  { href: '/respostas', title: 'Respostas dos alunos', role: 'ADMIN' },
  { href: '/usuarios', title: 'Gestão de usuários', role: 'ADMIN' },
  { href: '/ordens', title: 'Gestão de ordens', role: 'ADMIN' },
] as const;

function available(node: ReturnType<typeof useSitemap>, href: string): boolean {
  return !!node && ((typeof node.href === 'string' ? node.href : node.href.pathname).split('/').filter(segment => !segment.startsWith('(')).join('/') === href || node.children.some(child => available(child, href)));
}

export default function Home() {
  const profile = useResource<{ usuario: AuthSession['usuario'] }>('/auth/me');
  const sitemap = useSitemap();
  async function logout() {
    await SecureStore.deleteItemAsync(TOKEN_STORAGE_KEY);
    router.replace('/');
  }
  return <Screen title="Painel">
    <Notice busy={profile.busy} error={profile.error} />
    {profile.data && <Card><Text style={ui.heading}>{profile.data.usuario.nome}</Text><Text style={ui.text}>Plataforma de treinamento</Text></Card>}
    {menu.filter(item => available(sitemap, item.href) && (!('role' in item) || item.role === profile.data?.usuario.cargo)).map(item =>
      <Action key={item.href} title={item.title} onPress={() => router.push(item.href as Href)} />)}
    <Action title="Sair" onPress={() => void logout()} />
  </Screen>;
}
