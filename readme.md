# Defesa Civil | Sistema de Treinamento

Aplicativo desenvolvido como projeto acadêmico para treinamento e simulação do preenchimento de formulários da Defesa Civil.

O sistema tem como objetivo oferecer um ambiente de aprendizagem para praticar o preenchimento, a avaliação e o acompanhamento de formulários, reunindo funcionalidades administrativas e recursos de simulação.

> **Importante:** este é um projeto acadêmico e educacional. Não se destina à utilização como sistema operacional oficial da Defesa Civil.

---

## 👥 Equipe e contribuições

Projeto desenvolvido colaborativamente por estudantes do curso de Análise e Desenvolvimento de Sistemas.

### Integrantes

- **Ana Luiza**: gerenciamento do projeto, integração das contribuições e documentação.
- **Adriel**: desenvolvimento e levantamento e organização de requisitos.
- **Marcelle**: desenvolvimento e contribuição para as funcionalidades administrativas.
- **Pedro**: desenvolvimento das funcionalidades mobile, incluindo acesso, simulador e respostas.
- **Samara**: desenvolvimento e contribuição para a área de comunicados.
- **Ricardo**: acompanhamento e organização dos processos ágeis.
- **Helmer**: acompanhamento dos processos ágeis e contribuição para a documentação do projeto.

### Frentes de desenvolvimento integradas

As contribuições foram organizadas em branches específicas e posteriormente consolidadas na branch `main`.

| Branch | Frente de trabalho | Contribuição identificada |
|---|---|---|
| `mobile-01-acesso` | Acesso e painel autenticado | Pedro |
| `mobile-02-comunicados` | Comunicados e edição administrativa | Samara |
| `mobile-03-administracao` | Gestão de usuários e ordens | Marcelle |
| `mobile-04-simulador` | Simulador FIDE, DMATE e recursos | Ana Luiza |
| `mobile-05-respostas` | Respostas, avaliação e impressão | Pedro |
| `docs/gerenciamento-processos-ageis` | Documentação e gerenciamento do projeto | Ana Luiza e Helmer |

**Nota sobre as contribuições:** a identificação das frentes considera os commits associados às entregas principais no histórico Git. A tabela não representa necessariamente a autoria exclusiva de cada funcionalidade nem limita a participação dos demais integrantes.

---

## 🚀 Tecnologias utilizadas

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Prisma

### Banco de dados
- PostgreSQL
- Docker

### Aplicativo mobile
- Expo
- React Native
- TypeScript

---

## 📦 Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- Git
- Node.js e npm
- Docker Desktop
- Docker Compose

---

## ⚙️ Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/marczlle/app-defesa-civil.git
cd app-defesa-civil
```

### 2. Iniciar o banco de dados

Na pasta raiz do projeto, execute:

```bash
docker compose up -d
```

O PostgreSQL será disponibilizado na porta `5433` da máquina local.

### 3. Configurar o backend

Acesse a pasta do backend:

```bash
cd backend
npm install
```

Crie um arquivo `.env` com base no `.env.example`, preservando as demais variáveis necessárias.

A configuração da conexão com o banco de dados deve considerar a porta publicada pelo Docker:

```env
DATABASE_URL="postgresql://postgres:123456@localhost:5433/defesa_civil"
```

### 4. Executar as migrations do Prisma

Ainda na pasta `backend`, execute:

```bash
npx prisma migrate dev
```

#### O que são migrations?

Migrations são arquivos que registram alterações na estrutura do banco de dados, como criação de tabelas, colunas e relacionamentos.

O Prisma utiliza esses arquivos para aplicar as alterações necessárias e manter a estrutura do banco consistente entre os ambientes de desenvolvimento.

Dessa forma, a equipe compartilha o histórico de alterações do banco, sem precisar versionar os dados propriamente ditos.

### 5. Executar o backend

Na pasta `backend`:

```bash
npm run dev
```

### 6. Executar o frontend

Abra outro terminal e acesse a pasta `frontend`, a partir da raiz do projeto:

```bash
cd frontend
npm install
npm run dev
```

### 7. Executar o aplicativo mobile

Abra outro terminal e acesse:

```bash
cd pedro-hashm
npm install
npm run start
```

O Expo iniciará o ambiente de desenvolvimento do aplicativo mobile.

---

## 🧪 Endereços de acesso

| Serviço | Endereço |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:3001 (conforme configuração) |
| PostgreSQL | localhost:5433 |

---

## 📁 Estrutura do projeto

```text
app-defesa-civil/
├── backend/
├── frontend/
├── pedro-hashm/
├── docs/
├── docker-compose.yml
├── readme.md
└── Visualizao-Kanban.md
```

### Diretórios

- `backend/`: implementação dos serviços e regras de negócio.
- `frontend/`: interface web do sistema.
- `pedro-hashm/`: aplicativo mobile desenvolvido com Expo e React Native.
- `docs/`: documentação de gerenciamento e planejamento do projeto.

---

## 📚 Documentação do projeto

A pasta `docs/` reúne os documentos produzidos durante o planejamento e o gerenciamento do projeto, incluindo:

- Termo de Abertura do Projeto.
- Declaração de Escopo.
- Estrutura Analítica do Projeto (EAP).
- Plano de Gerenciamento do Projeto.
- Plano de Gerenciamento do Cronograma.
- Documento de Requisitos de Software.
- Matriz RACI.
- Plano de Gerenciamento dos Recursos Humanos.
- Planejamento de Custos e Orçamento.
- Cronograma e gráfico de Gantt.

O repositório também contém o material de organização do quadro Kanban.

---

## 📌 Observações

- O banco de dados é executado localmente por meio do Docker.
- Os dados do banco não são versionados no Git.
- A estrutura do banco é reproduzida por meio das migrations do Prisma.
- Arquivos com credenciais e informações sensíveis não devem ser publicados no repositório.
- As instruções de configuração devem ser ajustadas conforme as variáveis definidas nos arquivos `.env.example`.

---

## 🤝 Colaboração

O projeto foi desenvolvido de forma colaborativa, com divisão de responsabilidades entre desenvolvimento mobile, desenvolvimento web, documentação e gerenciamento dos processos ágeis.

A consolidação das branches na `main` reuniu as entregas das diferentes frentes de trabalho em uma única base de código, preservando o histórico de contribuições da equipe.
