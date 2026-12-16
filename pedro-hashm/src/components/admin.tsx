import { useState } from 'react';
import { Share, Text } from 'react-native';
import { Action, Card, Field, Notice, Screen, confirm, ui } from '@/components/ui';
import { api, message } from '@/services/api';
import { useResource } from '@/services/use-resource';

type Role = 'ALUNO' | 'ADMIN';
type Order = { id: number; nome: string; descricao?: string; ativo: boolean };
type User = { id: number; nome: string; email: string; cargo: Role; ativo: boolean; ordem_id?: number | null; ordem?: Order | null };
const roles: Role[] = ['ALUNO', 'ADMIN'];

export function AdminScreen({ orders = false }: { orders?: boolean }) {
  const path = orders ? '/ordens' : '/usuarios';
  const list = useResource<(User | Order)[]>(path);
  const activeOrders = useResource<Order[]>(orders ? null : '/ordens/ativas');
  const [selected, setSelected] = useState<User | Order | null>();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('ALUNO');
  const [orderId, setOrderId] = useState<number | null>(null);
  const [orderFilter, setOrderFilter] = useState<number | null>(null);
  const [inviting, setInviting] = useState(false);
  const [link, setLink] = useState('');
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function open(item: User | Order | null) {
    setSelected(item); setName(item?.nome ?? ''); setPassword(''); setError('');
    setDescription(item && 'descricao' in item ? item.descricao ?? '' : '');
    const user = item && 'email' in item ? item : null;
    setEmail(user?.email ?? ''); setRole(user?.cargo ?? 'ALUNO'); setOrderId(user?.ordem_id ?? null);
  }

  async function run(work: () => Promise<unknown>, refresh = true) {
    setBusy(true); setError('');
    try { await work(); if (refresh) { list.reload(); setSelected(undefined); } }
    catch (failure) { setError(message(failure)); }
    finally { setBusy(false); }
  }

  function save() {
    if (!name.trim() || (!orders && (!email.trim() || (!selected && !password)))) {
      setError('Preencha os campos obrigatórios.'); return;
    }
    const body = orders ? { nome: name.trim(), descricao: description.trim() } : {
      nome: name.trim(), email: email.trim().toLowerCase(), cargo: role, ordem_id: orderId,
      ...(password ? { senha: password } : {}),
    };
    void run(() => api(selected ? path + '/' + selected.id : path, { method: selected ? 'PUT' : 'POST', body }));
  }

  const items = list.data?.filter(item => {
    const user = 'email' in item ? item : null;
    return (orderFilter === null || user?.ordem_id === orderFilter) &&
      (item.nome + ' ' + (user?.email ?? '')).toLowerCase().includes(query.trim().toLowerCase());
  });

  return <Screen title={orders ? 'Gestão de ordens' : 'Gestão de usuários'}>
    <Notice busy={list.busy || busy} error={error || list.error || activeOrders.error} />
    {!!link && <Card><Text selectable style={ui.text}>{link}</Text>
      <Action title="Compartilhar link" onPress={() => void Share.share({ message: link }).catch(failure => setError(message(failure)))} />
      <Action title="Fechar link" onPress={() => setLink('')} />
    </Card>}
    {inviting ? <Card>
      <Field label="E-mail do convidado (opcional)" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      {roles.map(value => <Action key={value} title={role === value ? '✓ ' + value : value} onPress={() => setRole(value)} />)}
      <Action disabled={busy} title="Gerar convite" onPress={() => void run(async () => {
        const result = await api<{ link: string }>('/auth/convite', { method: 'POST', body: { email: email.trim() || undefined, cargo: role } });
        setLink(result.link); setInviting(false);
      }, false)} />
      <Action title="Cancelar" onPress={() => setInviting(false)} />
    </Card> : selected !== undefined ? <Card>
      <Text style={ui.heading}>{selected ? 'Editar' : 'Cadastrar'}</Text>
      <Field label="Nome" value={name} onChangeText={setName} />
      {orders ? <Field label="Descrição" value={description} onChangeText={setDescription} multiline /> : <>
        <Field label="E-mail" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        <Field label={selected ? 'Nova senha (opcional)' : 'Senha'} value={password} onChangeText={setPassword} secureTextEntry />
        {roles.map(value => <Action key={value} title={role === value ? '✓ ' + value : value} onPress={() => setRole(value)} />)}
        <Text style={ui.heading}>Ordem</Text>
        <Action title={orderId === null ? '✓ Sem ordem' : 'Sem ordem'} onPress={() => setOrderId(null)} />
        {activeOrders.data?.map(order => <Action key={order.id} title={(orderId === order.id ? '✓ ' : '') + order.nome} onPress={() => setOrderId(order.id)} />)}
        {selected && 'ordem' in selected && selected.ordem && !activeOrders.data?.some(order => order.id === selected.ordem_id) &&
          <Text style={ui.text}>Ordem atual: {selected.ordem.nome}</Text>}
      </>}
      <Action title="Salvar" disabled={busy} onPress={save} />
      <Action title="Cancelar" disabled={busy} onPress={() => setSelected(undefined)} />
    </Card> : <>
      <Action title={orders ? 'Nova ordem' : 'Novo usuário'} disabled={busy} onPress={() => open(null)} />
      {!orders && <Action title="Convidar usuário" disabled={busy} onPress={() => { open(null); setSelected(undefined); setInviting(true); }} />}
      <Field label="Buscar" value={query} onChangeText={setQuery} />
      {!orders && !!activeOrders.data?.length && <>
        <Action title={orderFilter === null ? '✓ Todas as ordens' : 'Todas as ordens'} onPress={() => setOrderFilter(null)} />
        {activeOrders.data.map(order => <Action key={order.id} title={(orderFilter === order.id ? '✓ ' : '') + order.nome} onPress={() => setOrderFilter(order.id)} />)}
      </>}
      {items?.length === 0 && <Text style={ui.text}>Nenhum resultado.</Text>}
      {items?.map(item => {
        const itemPath = path + '/' + item.id;
        const user = 'email' in item ? item : null;
        return <Card key={item.id}>
          <Text style={ui.heading}>{item.nome}</Text>
          <Text style={ui.text}>{user ? [user.email, user.cargo, user.ordem?.nome].filter(Boolean).join(' • ') : ('descricao' in item ? item.descricao : '')}</Text>
          <Text style={ui.text}>{item.ativo ? 'Ativo' : 'Inativo'}</Text>
          <Action title="Editar" disabled={busy} onPress={() => open(item)} />
          <Action title={item.ativo ? 'Desativar' : 'Ativar'} disabled={busy} onPress={() => void run(() => orders
            ? api(itemPath, { method: 'PUT', body: { ativo: !item.ativo } })
            : api(itemPath + (item.ativo ? '/desativar' : '/ativar'), { method: 'PATCH' }))} />
          {user && <>
            <Action title="Desbloquear" disabled={busy} onPress={() => void run(() => api(itemPath + '/desbloquear', { method: 'PATCH' }))} />
            <Action title="Gerar link de redefinição" disabled={busy} onPress={() => void run(async () => {
              const result = await api<{ link: string }>(itemPath + '/gerar-link-reset', { method: 'POST' }); setLink(result.link);
            }, false)} />
          </>}
          <Action title="Excluir" danger disabled={busy} onPress={() => confirm('Excluir ' + item.nome, 'Esta ação é permanente.', () => void run(() => api(itemPath, { method: 'DELETE' })))} />
        </Card>;
      })}
    </>}
  </Screen>;
}
