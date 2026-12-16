# DOC-02 – DECLARAÇÃO DE ESCOPO DO PROJETO

**Projeto:** Aplicativo Mobile para Treinamento e Simulação de Formulários da Defesa Civil

## Identificação do Projeto

| Campo | Descrição |
|---|---|
| Nome do Projeto | Desenvolvimento de Aplicativo Mobile para Treinamento e Simulação de Formulários da Defesa Civil |
| Instituição | Instituto Federal de Pernambuco (IFPE) – Campus Paulista |
| Disciplina | Gerenciamento de Projetos |
| Gerente do Projeto | Ana Luiza Leão Brasil e Silva |
| Equipe do Projeto | Adriel, Ana Luiza, Marcele, Pedro, Samara, Ricardo e Helmer |
| Período de Execução | 28/09/2026 a 31/12/2026 |
| Versão | 1.1 |
| Data da Revisão | 14/12/2026 |

## Histórico de Registro

| Versão | Data | Responsável | Descrição |
|---|---|---|---|
| 1.0 | 25/11/2026 | Equipe do projeto | Elaboração da Declaração de Escopo |
| 1.1 | 14/12/2026 | Equipe do projeto | Revisão e atualização do documento, incluindo a composição atualizada da equipe e ajustes de consistência documental |

---

## 1. Objetivo do Projeto

Desenvolver e validar, até 31/12/2026, um protótipo funcional de aplicativo mobile destinado ao treinamento e à simulação do preenchimento de formulários relacionados à Defesa Civil.

A aplicação deverá oferecer um ambiente controlado de aprendizagem, permitindo que os usuários pratiquem o preenchimento de formulários, recebam validações e feedback sobre informações ausentes ou inconsistentes e acompanhem os resultados de suas tentativas.

O aplicativo terá finalidade exclusivamente educacional, sem validade administrativa ou operacional, não realizando integração com sistemas oficiais da Defesa Civil.

## 2. Escopo do Produto

O produto consiste em um aplicativo mobile composto por módulos funcionais destinados à capacitação e à simulação de procedimentos relacionados ao preenchimento de formulários da Defesa Civil.

### 2.1. Autenticação e Controle de Acesso

Requisitos relacionados: RF01, RF02, RF03, RF04, RF05 e RNF02.

O aplicativo deverá permitir:

- Cadastro de novos usuários;
- Realização de login e logout;
- Autenticação por credenciais de acesso;
- Gerenciamento de sessões autenticadas;
- Proteção das credenciais e dos dados dos usuários.

A recuperação e a redefinição de senha poderão ser implementadas conforme a disponibilidade de tempo e os recursos do projeto, de acordo com o caráter condicional do RF04.

### 2.2. Gerenciamento de Usuários

Requisitos relacionados: RF06, RF07, RF08, RF09, RF10, RN01 e RN03.

O sistema deverá disponibilizar funcionalidades administrativas para:

- Visualização dos usuários cadastrados;
- Edição dos dados dos usuários;
- Alteração das permissões de acesso;
- Ativação e desativação de contas;
- Exclusão de usuários, respeitando as regras de segurança e integridade dos dados.

As operações administrativas deverão ser restritas aos usuários autorizados, conforme as regras de negócio definidas no Documento de Requisitos de Software.

### 2.3. Simulador de Formulários

Requisitos relacionados: RF11, RF12, RF13, RF14, RF15, RN04, RN05, RN07, RNF06, RNF07 e RNF08.

O aplicativo deverá disponibilizar formulários simulados baseados nas referências selecionadas para o projeto, permitindo:

- Reprodução dos formulários definidos para o ambiente de treinamento;
- Preenchimento das informações pelo usuário;
- Validação dos dados conforme as regras estabelecidas para cada formulário;
- Identificação de campos ausentes ou inconsistentes;
- Apresentação de mensagens claras sobre erros e resultados das validações;
- Conclusão e envio simulado dos formulários;
- Repetição das atividades de preenchimento.

O envio dos formulários será exclusivamente simulado, sem encaminhamento de informações para sistemas oficiais da Defesa Civil.

### 2.4. Registro e Acompanhamento de Tentativas

Requisitos relacionados: RF16, RF17, RF18 e RN06.

O sistema deverá permitir:

- Registro das tentativas de simulação realizadas;
- Associação das tentativas ao respectivo usuário autenticado, quando aplicável;
- Consulta aos resultados de atividades anteriores;
- Acompanhamento do desempenho do usuário nas atividades de treinamento.

Os registros serão utilizados exclusivamente para fins de acompanhamento educacional.

### 2.5. Comunicados

Requisitos relacionados: RF19, RF20, RF21, RF22 e RN02.

O aplicativo poderá disponibilizar um módulo de comunicados, contemplando:

- Criação de comunicados por administradores;
- Edição e exclusão de comunicados;
- Exibição dos comunicados aos usuários;
- Definição de prioridades para os comunicados, caso esse recurso seja implementado.

A implementação da definição de prioridade deverá considerar as limitações de prazo e os recursos disponíveis para o projeto.

### 2.6. Qualidade Técnica e Interface Mobile

Requisitos relacionados: RNF01, RNF03, RNF04, RNF05, RNF07, RNF08 e RNF09.

O produto deverá considerar:

- Interface adaptável a diferentes tamanhos de tela de dispositivos móveis compatíveis;
- Facilidade de navegação e clareza das informações;
- Simplicidade no preenchimento dos formulários;
- Tempo de resposta inferior a três segundos nas principais operações, em condições normais de utilização e quando tecnicamente aplicável;
- Suporte ao acesso simultâneo de múltiplos usuários, respeitando a capacidade da infraestrutura disponível;
- Utilização de ferramentas e tecnologias compatíveis com os recursos disponíveis;
- Organização do código-fonte e da documentação para facilitar a manutenção e a evolução futura.

## 3. Entregas do Projeto

As entregas estão divididas em artefatos de gerenciamento e artefatos técnicos.

### 3.1. Entregas de Gerenciamento

- Termo de Abertura do Projeto (TAP);
- Plano de Gerenciamento do Projeto (PGP);
- Declaração de Escopo;
- Estrutura Analítica do Projeto (EAP) e seu dicionário;
- Estimativa de custos;
- Cronograma detalhado;
- Plano de Recursos e matriz de responsabilidades (RACI);
- Matriz de riscos e plano de respostas;
- Relatório de encerramento e lições aprendidas.

### 3.2. Entregas Técnicas

- Documento de Requisitos de Software (DRS);
- Protótipo de interface mobile, incluindo telas e elementos visuais;
- Código-fonte documentado e versionado;
- Relatório de testes e validação;
- Protótipo funcional executável para demonstração final.

A inclusão de uma entrega nesta declaração representa sua previsão no planejamento do projeto, não necessariamente sua conclusão. A situação de cada artefato deverá ser acompanhada durante a execução.

## 4. Critérios de Aceitação

O projeto será considerado satisfatório quando atender aos seguintes critérios:

### 4.1. Documentação

- Os documentos de gerenciamento e os artefatos técnicos previstos deverão ser elaborados conforme o cronograma acadêmico;
- A documentação deverá apresentar consistência entre escopo, prazo, custos e requisitos;
- Os requisitos deverão manter correspondência com o Documento de Requisitos de Software.

### 4.2. Funcionamento do Aplicativo

O protótipo deverá demonstrar o fluxo principal de utilização:

1. Cadastro ou acesso do usuário;
2. Autenticação no aplicativo;
3. Acesso ao ambiente de treinamento;
4. Preenchimento de formulário simulado;
5. Validação das informações;
6. Apresentação de feedback;
7. Registro e consulta das tentativas realizadas.

### 4.3. Segurança e Isolamento Institucional

- O aplicativo não deverá encaminhar dados de treinamento para sistemas oficiais da Defesa Civil;
- Os formulários deverão apresentar finalidade exclusivamente educacional;
- As funcionalidades administrativas deverão respeitar as permissões de acesso estabelecidas;
- O protótipo não deverá produzir registros com validade administrativa ou operacional.

### 4.4. Desempenho e Usabilidade

- As principais operações deverão buscar atender ao tempo de resposta inferior a três segundos, conforme RNF03;
- A interface deverá apresentar legibilidade e navegação adequada nos dispositivos ou emuladores utilizados nos testes;
- As telas deverão adaptar-se aos diferentes tamanhos de tela considerados durante a validação;
- As mensagens de erro e validação deverão ser claras e compreensíveis.

## 5. Não Escopo do Projeto

Não fazem parte do escopo deste projeto:

- Substituição dos sistemas oficiais da Defesa Civil;
- Utilização do aplicativo em operações reais de atendimento a ocorrências;
- Integração com APIs, bancos de dados ou sistemas governamentais;
- Encaminhamento de formulários preenchidos para órgãos oficiais;
- Certificação, homologação ou aprovação institucional do aplicativo;
- Implantação oficial da solução em órgãos da Defesa Civil;
- Obrigatoriedade de reprodução integral das funcionalidades do sistema web anteriormente desenvolvido pelo grupo;
- Publicação do aplicativo nas lojas Google Play ou Apple App Store;
- Prestação de suporte, manutenção ou hospedagem após o encerramento do projeto, previsto para 31/12/2026.

## 6. Premissas e Restrições

### 6.1. Premissas

Para a execução do projeto, considera-se que:

- Os sete integrantes da equipe estarão disponíveis para desenvolver as atividades previstas, conforme a divisão de responsabilidades estabelecida;
- A equipe terá acesso a computadores e dispositivos móveis ou emuladores para desenvolvimento e testes;
- Serão utilizadas ferramentas e tecnologias gratuitas ou de código aberto, quando compatíveis com as necessidades do projeto;
- As referências necessárias para a reprodução dos formulários estarão disponíveis para consulta;
- A equipe contará com orientação docente durante a execução do projeto;
- Os requisitos definidos no Documento de Requisitos de Software servirão como referência para o desenvolvimento e a validação do produto.

### 6.2. Restrições

O projeto deverá respeitar as seguintes limitações:

- O prazo final de execução está estabelecido em 31/12/2026;
- O desenvolvimento estará limitado aos recursos humanos, técnicos e financeiros disponíveis;
- A compatibilidade será verificada nos dispositivos e emuladores acessíveis à equipe, sem garantia de funcionamento em todos os modelos existentes;
- A aplicação deverá manter finalidade exclusivamente educacional;
- Não deverá haver integração com sistemas oficiais da Defesa Civil;
- A execução do projeto estará condicionada à disponibilidade de ferramentas, infraestrutura e recursos compatíveis com o ambiente acadêmico.

## 7. Custos do Projeto

Os custos do projeto serão definidos a partir do levantamento dos recursos efetivamente utilizados durante o desenvolvimento.

A estimativa financeira deverá considerar, quando aplicável:

- Infraestrutura e serviços utilizados;
- Ferramentas e tecnologias necessárias;
- Recursos de desenvolvimento e testes;
- Outros custos diretamente relacionados à execução do projeto.

**Situação atual:** valores pendentes de levantamento e consolidação.

Não serão registrados valores como custo zero definitivo antes da verificação dos recursos utilizados e de eventuais despesas relacionadas ao projeto.

---

**Documento de referência:** Documento de Requisitos de Software – Projeto Defesa Civil Treinamento Digital Mobile.

**Observação:** Esta Declaração de Escopo deverá ser utilizada em conjunto com o Termo de Abertura do Projeto e os demais documentos de gerenciamento, mantendo consistência entre as versões e os registros do projeto.