import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';

import RecaptchaChallenge from '@/components/recaptcha-challenge';
import {
  API_URL_STORAGE_KEY,
  TOKEN_STORAGE_KEY,
  authenticate,
  normalizeApiUrl,
} from '@/services/auth';

const configuredApiUrl = process.env.EXPO_PUBLIC_API_URL?.trim() ?? '';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [apiUrl, setApiUrl] = useState(configuredApiUrl);
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaVersion, setCaptchaVersion] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    SecureStore.getItemAsync(API_URL_STORAGE_KEY)
      .then((savedApiUrl) => {
        if (isMounted && savedApiUrl) setApiUrl(savedApiUrl);
      })
      .catch(() => {
        // The URL field remains editable if secure storage is unavailable.
      });

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleLogin() {
    if (isSubmitting) return;
    setErrorMessage('');

    let normalizedApiUrl: string;
    try {
      normalizedApiUrl = normalizeApiUrl(apiUrl);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Informe a URL do backend.');
      return;
    }

    if (!email.trim() || !password) {
      setErrorMessage('Informe seu email e sua senha.');
      return;
    }

    if (!captchaToken) {
      setErrorMessage('Confirme a verificação de segurança para continuar.');
      return;
    }

    setIsSubmitting(true);
    try {
      await SecureStore.setItemAsync(API_URL_STORAGE_KEY, normalizedApiUrl);
      const session = await authenticate({
        apiUrl: normalizedApiUrl,
        email,
        password,
        recaptchaToken: captchaToken,
      });

      await SecureStore.setItemAsync(TOKEN_STORAGE_KEY, session.token);
      setPassword('');
      router.replace('/painel');
    } catch (error) {
      setCaptchaToken('');
      setCaptchaVersion((version) => version + 1);
      const message = error instanceof Error ? error.message : '';
      setErrorMessage(
        message.includes('Network request failed')
          ? 'Não consegui acessar o backend. Confira a URL do ngrok e se a API está rodando na porta 8080.'
          : message || 'Não foi possível entrar. Tente novamente.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <View style={styles.brandMark}>
              <View style={[styles.brandStripe, styles.blueStripe]} />
              <View style={[styles.brandStripe, styles.whiteStripe]} />
              <View style={[styles.brandStripe, styles.redStripe]} />
              <View style={[styles.brandStripe, styles.yellowStripe]} />
              <View style={[styles.brandStripe, styles.greenStripe]} />
            </View>

            <Text style={styles.kicker}>DEFESA CIVIL DE PERNAMBUCO</Text>
            <Text style={styles.title}>Entrar</Text>
            <Text style={styles.subtitle}>Acesse sua conta para continuar.</Text>

            <View style={styles.form}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect={false}
                keyboardType="email-address"
                onChangeText={setEmail}
                placeholder="voce@email.com"
                placeholderTextColor="#8A96A8"
                returnKeyType="next"
                style={styles.input}
                value={email}
              />

              <Text style={styles.label}>Senha</Text>
              <TextInput
                autoCapitalize="none"
                autoComplete="password"
                onChangeText={setPassword}
                onSubmitEditing={handleLogin}
                placeholder="Sua senha"
                placeholderTextColor="#8A96A8"
                returnKeyType="go"
                secureTextEntry
                style={styles.input}
                value={password}
              />

              <Text style={styles.label}>URL do backend (ngrok)</Text>
              <TextInput
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="url"
                onChangeText={setApiUrl}
                placeholder="https://seu-endereco.ngrok-free.app"
                placeholderTextColor="#8A96A8"
                returnKeyType="done"
                style={styles.input}
                value={apiUrl}
              />

              <View style={styles.captchaSection}>
                <Text style={styles.label}>Verificação de segurança</Text>
                <View style={styles.captchaFrame}>
                  <RecaptchaChallenge
                    key={captchaVersion}
                    onError={(message) => setErrorMessage(message)}
                    onToken={setCaptchaToken}
                  />
                </View>
              </View>

              {errorMessage ? (
                <Text accessibilityRole="alert" style={styles.errorMessage}>
                  {errorMessage}
                </Text>
              ) : null}

              <Pressable
                accessibilityRole="button"
                disabled={isSubmitting}
                onPress={handleLogin}
                style={({ pressed }) => [
                  styles.submitButton,
                  pressed && !isSubmitting && styles.submitButtonPressed,
                  isSubmitting && styles.submitButtonDisabled,
                ]}>
                {isSubmitting ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.submitButtonText}>Entrar</Text>
                )}
              </Pressable>
            </View>
          </View>

          <Text style={styles.footer}>Plataforma de treinamento</Text>
          <Link href="/forgot-password" style={{ color: '#154580', textAlign: 'center', marginTop: 12 }}>Esqueci minha senha</Link>
  <Link href="/register" style={{ color: '#154580', textAlign: 'center', marginTop: 12 }}>Tenho um convite</Link>
            </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F2F5FA',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
  card: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 440,
    padding: 24,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    shadowColor: '#0F2B4C',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
  },
  brandMark: {
    height: 5,
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: 6,
    marginBottom: 25,
  },
  brandStripe: {
    flex: 1,
  },
  blueStripe: { backgroundColor: '#003882' },
  whiteStripe: { backgroundColor: '#E8EDF5' },
  redStripe: { backgroundColor: '#E1001A' },
  yellowStripe: { backgroundColor: '#FFD100' },
  greenStripe: { backgroundColor: '#009B3A' },
  kicker: {
    color: '#49617C',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  title: {
    marginTop: 9,
    color: '#102B4E',
    fontSize: 30,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 7,
    color: '#63748A',
    fontSize: 15,
    lineHeight: 22,
  },
  form: {
    marginTop: 27,
    gap: 10,
  },
  label: {
    marginTop: 5,
    color: '#253B57',
    fontSize: 13,
    fontWeight: '600',
  },
  input: {
    minHeight: 50,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#D7E0EB',
    borderRadius: 11,
    backgroundColor: '#FBFCFE',
    color: '#172B45',
    fontSize: 15,
  },
  captchaSection: {
    marginTop: 5,
    gap: 7,
  },
  captchaFrame: {
    minHeight: 84,
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E0E6EE',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  errorMessage: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 9,
    backgroundColor: '#FFF0F0',
    color: '#A12727',
    fontSize: 13,
    lineHeight: 19,
  },
  submitButton: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
    borderRadius: 11,
    backgroundColor: '#003882',
  },
  submitButtonPressed: {
    backgroundColor: '#002D68',
  },
  submitButtonDisabled: {
    opacity: 0.72,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  footer: {
    marginTop: 18,
    color: '#78879A',
    fontSize: 12,
    textAlign: 'center',
  },
});
