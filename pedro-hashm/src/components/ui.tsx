import type { ReactNode } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const ui = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#eef3fa' },
  content: { padding: 18, gap: 14, paddingBottom: 32 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 16, gap: 12, borderWidth: 1, borderColor: '#d9e3f0' },
  title: { fontSize: 25, fontWeight: '800', color: '#10305c' },
  heading: { fontSize: 17, fontWeight: '700', color: '#10305c' },
  text: { color: '#233b56', fontSize: 16, lineHeight: 23 },
  error: { color: '#a51f30', fontSize: 15 },
  input: { borderWidth: 1, borderColor: '#aabbd0', backgroundColor: '#fff', borderRadius: 8, padding: 12, minHeight: 46, color: '#102841', fontSize: 16 },
  action: { backgroundColor: '#154580', padding: 12, borderRadius: 8, alignItems: 'center', minHeight: 46, justifyContent: 'center' },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
});

export function Screen({ title, children }: { title: string; children: ReactNode }) {
  return <SafeAreaView style={ui.safe} edges={['bottom']}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={ui.content}><Text accessibilityRole="header" style={ui.title}>{title}</Text>{children}</ScrollView></SafeAreaView>;
}

export function Card({ children }: { children: ReactNode }) {
  return <View style={ui.card}>{children}</View>;
}

export function Action({ title, onPress, disabled, danger }: { title: string; onPress: () => void; disabled?: boolean; danger?: boolean }) {
  return <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={[ui.action, danger && { backgroundColor: '#a51f30' }, disabled && { opacity: 0.55 }]}>
    <Text style={{ color: '#fff', fontSize: 15, fontWeight: '700', textAlign: 'center' }}>{title}</Text>
  </Pressable>;
}

export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return <View style={{ gap: 5 }}><Text style={ui.heading}>{label}</Text><TextInput {...props} accessibilityLabel={label} style={[ui.input, props.multiline && { minHeight: 105, textAlignVertical: 'top' }, props.style]} /></View>;
}

export function Notice({ busy, error }: { busy?: boolean; error?: string }) {
  return <>{busy && <ActivityIndicator accessibilityLabel="Carregando" />}{!!error && <Text accessibilityRole="alert" style={ui.error}>{error}</Text>}</>;
}

export function confirm(title: string, text: string, action: () => void) {
  Alert.alert(title, text, [{ text: 'Cancelar', style: 'cancel' }, { text: 'Confirmar', style: 'destructive', onPress: action }]);
}
