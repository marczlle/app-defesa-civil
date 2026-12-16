# DOC-06 – DOCUMENTO DE REQUISITOS DE SOFTWARE

**Projeto:** Defesa Civil Treinamento Digital Mobile  
**Tipo de documento:** Documento de Requisitos de Software (DRS)  
**Gerente do projeto:** Ana Luiza Leão Brasil e Silva  
**Equipe atual:** Adriel, Ana Luiza, Marcelle, Pedro, Samara, Ricardo e Helmer  
**Autores da versão original:** Adriel, Ana Luiza, Marcelle, Pedro e Samara  
**Data da versão:** 14/12/2026  
**Versão:** 1.1

---

## Histórico de Revisões

| Versão | Data | Responsável | Descrição |
|---|---|---|---|
| 1.0 | Data da elaboração original | Autores originais | Elaboração inicial do Documento de Requisitos de Software. |
| 1.1 | 14/12/2026 | Equipe do projeto | Revisão da identificação, padronização e organização do documento. |

## 1. INTRODUÇÃO

### 1.1. Objetivo

Este documento tem como objetivo especificar os requisitos funcionais e não funcionais de um aplicativo mobile destinado ao treinamento e à simulação do preenchimento de formulários relacionados à Defesa Civil. A aplicação deverá oferecer um ambiente controlado de aprendizagem, permitindo que os usuários pratiquem o preenchimento de formulários, recebam feedback sobre as informações inseridas e acompanhem suas tentativas.

### 1.2. Escopo

O aplicativo permitirá o acesso de usuários autenticados, a realização de atividades de treinamento, a simulação do preenchimento de formulários, a validação das informações inseridas e o acompanhamento dos resultados das tentativas realizadas.

A solução será desenvolvida para dispositivos móveis, considerando aspectos de usabilidade, navegação e adaptação a diferentes tamanhos de tela. O aplicativo terá finalidade exclusivamente educacional e não realizará integração com sistemas oficiais da Defesa Civil.

## 2. DESCRIÇÃO GERAL

### 2.1. Visão do Sistema

O sistema será um aplicativo mobile composto por funcionalidades voltadas à capacitação e à simulação de procedimentos relacionados ao preenchimento de formulários da Defesa Civil.

A aplicação deverá permitir que os usuários acessem as atividades de treinamento, preencham formulários simulados, recebam informações sobre erros ou inconsistências e consultem os resultados das simulações realizadas.

O aplicativo poderá contar com uma estrutura de apoio à gestão de usuários e dos conteúdos de treinamento, conforme as funcionalidades definidas para a versão inicial do projeto.

### 2.2. Usuários

- **Operador (usuário comum):** usuário que acessa o aplicativo para realizar atividades de treinamento, preencher formulários simulados e consultar os resultados de suas tentativas.

- **Administrador/Supervisor:** usuário responsável pelas atividades administrativas previstas no sistema, como o gerenciamento de contas e, caso implementado, a administração dos conteúdos de treinamento e dos comunicados.

### 2.3. Restrições

- O aplicativo não deverá realizar integração com sistemas oficiais da Defesa Civil.
- A aplicação deverá ser desenvolvida para utilização em dispositivos móveis compatíveis com as tecnologias selecionadas pelo grupo.
- A reprodução dos formulários deverá respeitar as referências e as regras de simulação definidas para o projeto.
- Os formulários preenchidos terão finalidade exclusivamente educacional, sem validade administrativa ou operacional.
- O desenvolvimento estará limitado ao escopo, aos recursos e ao prazo estabelecidos para o projeto acadêmico.
- A compatibilidade será verificada nos dispositivos ou emuladores disponíveis para a equipe, sem garantia de funcionamento em todos os modelos existentes.

## 3. REQUISITOS FUNCIONAIS (RF)

### 3.1. Autenticação e Acesso

**RF01:** O aplicativo deve permitir o cadastro de novos usuários, conforme as regras de acesso definidas para o sistema.

**RF02:** O aplicativo deve permitir que os usuários realizem login e logout.

**RF03:** O sistema deve autenticar os usuários por meio de credenciais de acesso.

**RF04:** O sistema deve permitir a recuperação e a redefinição de senha, caso essa funcionalidade seja incluída no escopo de implementação.

**RF05:** O sistema deve controlar as sessões de acesso dos usuários autenticados.

### 3.2. Gestão de Usuários

**RF06:** O sistema deve permitir que administradores visualizem os usuários cadastrados.

**RF07:** O sistema deve permitir que administradores editem os dados dos usuários.

**RF08:** O sistema deve permitir que administradores alterem as permissões de acesso dos usuários.

**RF09:** O sistema deve permitir que administradores ativem ou desativem contas.

**RF10:** O sistema deve permitir que administradores excluam usuários, respeitando as regras de segurança e integridade dos dados.

### 3.3. Simulador de Formulários

**RF11:** O aplicativo deve disponibilizar formulários simulados baseados nas referências selecionadas para o projeto.

**RF12:** O sistema deve validar as informações preenchidas conforme as regras de validação definidas para cada formulário.

**RF13:** O aplicativo deve permitir a conclusão e o envio simulado dos formulários, sem encaminhar informações para sistemas oficiais.

**RF14:** O aplicativo deve permitir que o usuário realize novamente uma atividade de preenchimento.

**RF15:** O sistema deve apresentar feedback sobre o resultado do preenchimento, identificando erros ou inconsistências encontrados durante a simulação.

### 3.4. Registro e Acompanhamento de Tentativas

**RF16:** O sistema deve registrar as tentativas de simulação realizadas pelos usuários.

**RF17:** O aplicativo deve permitir que o usuário consulte os resultados de suas tentativas anteriores, conforme as informações armazenadas pelo sistema.

**RF18:** O sistema deve associar os registros das tentativas ao respectivo usuário, quando houver autenticação.

### 3.5. Comunicados

**RF19:** O sistema deve permitir que administradores criem comunicados relacionados ao treinamento.

**RF20:** O sistema deve permitir que administradores editem e excluam comunicados.

**RF21:** O sistema deve permitir que administradores definam a prioridade dos comunicados, caso esse recurso seja implementado.

**RF22:** O aplicativo deve disponibilizar os comunicados aos usuários conforme as regras de exibição definidas para o sistema.

## 4. REQUISITOS NÃO FUNCIONAIS (RNF)

**RNF01:** A interface do aplicativo deve adaptar-se a diferentes tamanhos de tela de dispositivos móveis compatíveis com a solução.

**RNF02:** O sistema deve proteger as credenciais e os dados dos usuários, utilizando mecanismos adequados de autenticação e controle de acesso.

**RNF03:** As principais operações do aplicativo devem apresentar tempo de resposta inferior a 3 segundos em condições normais de utilização, quando tecnicamente aplicável.

**RNF04:** A arquitetura do sistema deve permitir o acesso simultâneo de múltiplos usuários, respeitando a capacidade da infraestrutura disponível.

**RNF05:** A solução deverá utilizar ferramentas e tecnologias compatíveis com os recursos disponíveis para o desenvolvimento e a execução do projeto.

**RNF06:** O aplicativo não deve encaminhar dados de treinamento para sistemas oficiais da Defesa Civil.

**RNF07:** A interface deve priorizar a clareza das informações, a facilidade de navegação e a simplicidade de preenchimento em telas de dispositivos móveis.

**RNF08:** O sistema deve apresentar mensagens claras para informar erros de preenchimento, falhas de validação e problemas de acesso.

**RNF09:** O código e a documentação devem ser organizados de forma a facilitar a manutenção e a evolução futura da aplicação.

## 5. REGRAS DE NEGÓCIO (RN)

**RN01:** Apenas administradores podem realizar operações administrativas de gestão de usuários.

**RN02:** Apenas administradores podem criar, editar ou excluir comunicados, caso o módulo de comunicados seja implementado.

**RN03:** Usuários comuns não podem acessar funcionalidades administrativas restritas.

**RN04:** Os formulários preenchidos no aplicativo possuem finalidade exclusivamente educacional e não têm validade oficial.

**RN05:** As validações realizadas pelo sistema correspondem às regras definidas para o ambiente de simulação e não substituem a análise ou a validação realizada pelos sistemas oficiais.

**RN06:** As tentativas de preenchimento devem ser associadas ao usuário correspondente, quando aplicável, e utilizadas exclusivamente para o acompanhamento das atividades de treinamento.

**RN07:** Nenhuma atividade realizada no aplicativo deve ser interpretada como registro, comunicação ou atendimento de uma ocorrência real da Defesa Civil.

## 6. OBSERVAÇÕES SOBRE O ESCOPO

Os requisitos descritos neste documento representam a proposta inicial do aplicativo mobile. A implementação efetiva de cada funcionalidade deverá ser confirmada durante o planejamento detalhado e a definição do escopo definitivo.

Funcionalidades como recuperação de senha, prioridade de comunicados e outras operações administrativas poderão ser reavaliadas conforme o prazo, os recursos e as prioridades do projeto.

A aplicação será desenvolvida como projeto acadêmico independente do sistema web anteriormente elaborado pelo grupo. Os conhecimentos e documentos produzidos no projeto anterior poderão servir como referência, sem obrigatoriedade de reprodução integral de suas funcionalidades ou de integração entre as duas soluções.