import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';

const siteKey =
  process.env.EXPO_PUBLIC_RECAPTCHA_SITE_KEY?.trim() ||
  '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';
const baseUrl = process.env.EXPO_PUBLIC_RECAPTCHA_BASE_URL?.trim() || 'https://localhost';

type Props = {
  onToken: (token: string) => void;
  onError: (message: string) => void;
};

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export default function RecaptchaChallenge({ onToken, onError }: Props) {
  const html = useMemo(() => {
    const safeSiteKey = escapeHtml(siteKey);

    return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
    <meta charset="utf-8" />
    <style>
      html, body { margin: 0; padding: 0; width: 304px; height: 84px; overflow: hidden; background: transparent; }
      body { display: flex; align-items: center; font-family: Arial, sans-serif; }
      #captcha { width: 304px; height: 78px; transform: scale(.9); transform-origin: left center; }
    </style>
  </head>
  <body>
    <div id="captcha"></div>
    <script>
      function sendMessage(message) {
        if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify(message));
      }
      function renderCaptcha() {
        try {
          grecaptcha.render('captcha', {
            sitekey: '${safeSiteKey}',
            callback: function(token) { sendMessage({ type: 'token', token: token }); },
            'expired-callback': function() { sendMessage({ type: 'expired' }); },
            'error-callback': function() { sendMessage({ type: 'error' }); }
          });
        } catch (error) {
          sendMessage({ type: 'error' });
        }
      }
    </script>
    <script src="https://www.google.com/recaptcha/api.js?onload=renderCaptcha&render=explicit&hl=pt-BR" async defer></script>
  </body>
</html>`;
  }, []);

  function handleMessage(event: WebViewMessageEvent) {
    try {
      const message = JSON.parse(event.nativeEvent.data) as {
        type?: string;
        token?: string;
      };

      if (message.type === 'token' && message.token) {
        onToken(message.token);
      } else if (message.type === 'expired') {
        onToken('');
        onError('A verificação expirou. Confirme novamente antes de entrar.');
      } else if (message.type === 'error') {
        onToken('');
        onError('Não foi possível carregar o reCAPTCHA. Verifique a conexão do celular.');
      }
    } catch {
      onToken('');
      onError('Não foi possível validar o reCAPTCHA.');
    }
  }

  return (
    <View style={styles.container}>
      <WebView
        source={{ html, baseUrl }}
        originWhitelist={['*']}
        javaScriptEnabled
        domStorageEnabled
        thirdPartyCookiesEnabled
        scrollEnabled={false}
        bounces={false}
        onMessage={handleMessage}
        onError={() => onError('Não foi possível carregar o reCAPTCHA. Verifique a conexão do celular.')}
        style={styles.webView}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 84,
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  webView: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
