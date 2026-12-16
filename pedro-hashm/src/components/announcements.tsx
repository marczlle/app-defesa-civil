import { useCallback, useState } from 'react';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import { Action, Card, Field, Notice, Screen, confirm, ui } from '@/components/ui';
import { api, message } from '@/services/api';
import { useResource } from '@/services/use-resource';
import type { AuthSession } from '@/services/auth';

type Announcement = { id: number; titulo: string; conteudo: string; publicado_em: string; autor?: { nome: string } };

function useAdmin() {
  return useResource<{ usuario: AuthSession['usuario'] }>('/auth/me').data?.usuario.cargo === 'ADMIN';
}

export function AnnouncementList() {
  const list = useResource<Announcement[]>('/comunicados');
  const { reload } = list;
  useFocusEffect(useCallback(() => { reload(); }, [reload]));
  const admin = useAdmin();
  const [search, setSearch] = useState('');
  const query = search.trim().toLocaleLowerCase('pt-BR');
  const items = list.data?.filter(item => (item.titulo + ' ' + item.conteudo).toLocaleLowerCase('pt-BR').includes(query));
  return <Screen title="Comunicados">
    <Field label="Buscar comunicado" value={search} onChangeText={setSearch} />
    {admin && <Action title="Novo comunicado" onPress={() => router.push('/comunicados/criar')} />}
    <Notice busy={list.busy} error={list.error} />
    <Action title="Atualizar lista" onPress={list.reload} />
    {items?.length === 0 && <Text style={ui.text}>Nenhum comunicado encontrado.</Text>}
    {items?.map(item => <Card key={item.id}>
      <Text style={ui.heading}>{item.titulo}</Text>
      <Text style={ui.text} numberOfLines={3}>{item.conteudo}</Text>
      <Action title="Ler comunicado" onPress={() => router.push({ pathname: '/comunicados/[id]', params: { id: item.id } })} />
    </Card>)}
  </Screen>;
}

export function AnnouncementDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const path = '/comunicados/' + encodeURIComponent(id);
  const item = useResource<Announcement>(path);
  const admin = useAdmin();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function remove() {
    setBusy(true);
    setError('');
    try { await api(path, { method: 'DELETE' }); router.replace('/comunicados'); }
    catch (failure) { setError(message(failure)); }
    finally { setBusy(false); }
  }
  return <Screen title={item.data?.titulo ?? 'Comunicado'}>
    <Notice busy={busy || item.busy} error={error || item.error} />
    {item.data && <Card>
      <Text style={ui.text}>{item.data.autor?.nome ?? 'Defesa Civil'} • {new Date(item.data.publicado_em).toLocaleDateString('pt-BR')}</Text>
      <Text selectable style={ui.text}>{item.data.conteudo}</Text>
      {admin && <>
        <Action title="Editar" disabled={busy} onPress={() => router.push({ pathname: '/comunicados/[id]/editar', params: { id } })} />
        <Action title="Excluir" danger disabled={busy} onPress={() => confirm('Excluir comunicado', 'Esta ação é permanente.', () => void remove())} />
      </>}
    </Card>}
  </Screen>;
}

function Editor({ item }: { item?: Announcement }) {
  const [title, setTitle] = useState(item?.titulo ?? '');
  const [content, setContent] = useState(item?.conteudo ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function save() {
    if (!title.trim() || !content.trim()) { setError('Preencha o título e o conteúdo.'); return; }
    setBusy(true);
    setError('');
    try {
      const saved = await api<Announcement>(item ? '/comunicados/' + item.id : '/comunicados', {
        method: item ? 'PUT' : 'POST', body: { titulo: title.trim(), conteudo: content.trim() },
      });
      router.replace({ pathname: '/comunicados/[id]', params: { id: saved.id } });
    } catch (failure) { setError(message(failure)); }
    finally { setBusy(false); }
  }
  return <Card><Field label="Título" value={title} onChangeText={setTitle} />
    <Field label="Conteúdo" multiline value={content} onChangeText={setContent} />
    <Notice busy={busy} error={error} /><Action title="Salvar comunicado" disabled={busy} onPress={() => void save()} />
  </Card>;
}

export function AnnouncementEditor({ editing = false }: { editing?: boolean }) {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = useResource<Announcement>(editing ? '/comunicados/' + encodeURIComponent(id) : null);
  return <Screen title={editing ? 'Editar comunicado' : 'Novo comunicado'}>
    <Notice busy={item.busy} error={item.error} />
    {(!editing || item.data) && <Editor item={item.data} />}
  </Screen>;
}
