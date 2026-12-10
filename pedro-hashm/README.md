# App mobile — Defesa Civil

App React Native com Expo Go para a plataforma de treinamento da Defesa Civil.

## Rodar no celular

1. Instale o **Expo Go** no celular.
2. No computador, confirme que o PostgreSQL do projeto está ligado e inicie o backend. No primeiro uso, instale as dependências:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. Em outro terminal, exponha a API local pela porta 8080:

   ```bash
   ngrok http 8080
   ```

4. Em outro terminal, inicie o Expo dentro desta pasta. No primeiro uso, instale as dependências:

   ```bash
   cd pedro-hashm
   npm install
   npm start
   ```

5. Escaneie o QR code com o Expo Go e, na tela de login, cole o endereço HTTPS exibido pelo ngrok. O app salva esse endereço no armazenamento seguro do celular.

O endereço público do ngrok pode mudar quando o túnel reinicia. Se isso acontecer, atualize o campo **URL do backend (ngrok)** no app. Não acrescente `/auth` ao endereço.

## Chaves do reCAPTCHA

O app usa o mesmo reCAPTCHA v2 do login web. Por padrão, usa a chave de teste que já está como fallback em `frontend/app/page.tsx`. Se o backend estiver configurado com outra chave secreta, preencha `EXPO_PUBLIC_RECAPTCHA_SITE_KEY` em um arquivo `.env` local com a chave pública correspondente. A origem autorizada pelo Google fica em `EXPO_PUBLIC_RECAPTCHA_BASE_URL`; para a chave de teste, o valor padrão é `https://localhost`.

Use `.env.example` como referência. Nunca coloque `RECAPTCHA_SECRET_KEY` no app: essa chave permanece somente no backend.

## Comandos úteis

```bash
npm start
npx expo lint
npx tsc --noEmit
```
