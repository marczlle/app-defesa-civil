# DOC-03 – ESTRUTURA ANALÍTICA DO PROJETO (EAP)

**Projeto:** Aplicativo Mobile para Treinamento e Simulação de Formulários da Defesa Civil

## Identificação do Projeto

| Campo | Informação |
|---|---|
| Projeto | Desenvolvimento de Aplicativo Mobile para Treinamento e Simulação de Formulários da Defesa Civil |
| Gerente do Projeto | Ana Luiza Leão Brasil e Silva |
| Equipe | Adriel, Ana Luiza, Marcele, Pedro, Samara, Ricardo e Helmer |
| Instituição | IFPE – Campus Paulista |
| Disciplina | Gerenciamento de Projetos |
| Período previsto | 28/09/2026 a 31/12/2026 |
| Versão | 1.1 |
| Data de elaboração/revisão | 14/12/2026 |

## Histórico de Registro

| Versão | Data | Responsável | Descrição |
|---|---|---|---|
| 1.0 | 25/11/2026 | Equipe do projeto | Elaboração da Estrutura Analítica do Projeto e do Dicionário da EAP |
| 1.1 | 14/12/2026 | Equipe do projeto | Revisão e atualização da composição da equipe e dos registros de planejamento |

---

## 1. Estrutura Analítica do Projeto

A Estrutura Analítica do Projeto decompõe o escopo total em cinco entregas principais (Nível 1) e 19 pacotes de trabalho (Nível 2), organizando hierarquicamente o trabalho necessário para a produção do aplicativo mobile e dos respectivos artefatos de gerenciamento.

| Código EAP | Entrega / Pacote de Trabalho | Nível |
|---|---|---|
| 1 | Aplicativo Mobile de Treinamento da Defesa Civil | Nível 0 (Projeto) |
| 1.1 | Gerenciamento e Planejamento do Projeto | Nível 1 (Entrega) |
| 1.1.1 | Iniciação e Termo de Abertura do Projeto (TAP) | Pacote de Trabalho |
| 1.1.2 | Plano de Gerenciamento do Projeto (PGP) | Pacote de Trabalho |
| 1.1.3 | Definição de Escopo e Estrutura Analítica do Projeto (EAP) | Pacote de Trabalho |
| 1.1.4 | Planejamento de Custos, Cronograma (Gantt) e Recursos (RACI) | Pacote de Trabalho |
| 1.1.5 | Análise e Matriz de Riscos | Pacote de Trabalho |
| 1.2 | Análise de Requisitos e Design (UI/UX) | Nível 1 (Entrega) |
| 1.2.1 | Levantamento e Especificação de Requisitos de Software (ERS) | Pacote de Trabalho |
| 1.2.2 | Mapeamento dos Formulários e Regras de Validação | Pacote de Trabalho |
| 1.2.3 | Prototipação de Interfaces Mobile e Fluxos de Navegação | Pacote de Trabalho |
| 1.3 | Desenvolvimento da Aplicação Mobile | Nível 1 (Entrega) |
| 1.3.1 | Configuração de Ambiente, Arquitetura e Persistência de Dados | Pacote de Trabalho |
| 1.3.2 | Módulo de Autenticação e Gestão de Usuários (RF01–RF10) | Pacote de Trabalho |
| 1.3.3 | Módulo Simulador de Formulários e Validações (RF11–RF15) | Pacote de Trabalho |
| 1.3.4 | Módulo de Histórico e Acompanhamento de Tentativas (RF16–RF18) | Pacote de Trabalho |
| 1.3.5 | Módulo de Comunicados Administrativos (RF19–RF22) | Pacote de Trabalho |
| 1.4 | Testes, Qualidade e Validação | Nível 1 (Entrega) |
| 1.4.1 | Plano e Execução de Testes Funcionais e Regras de Negócio | Pacote de Trabalho |
| 1.4.2 | Testes de Usabilidade, Responsividade e Desempenho | Pacote de Trabalho |
| 1.4.3 | Correção de Defeitos e Homologação do Protótipo | Pacote de Trabalho |
| 1.5 | Encerramento e Entrega Final | Nível 1 (Entrega) |
| 1.5.1 | Consolidação da Documentação Técnica e Gerencial | Pacote de Trabalho |
| 1.5.2 | Registro de Lições Aprendidas | Pacote de Trabalho |
| 1.5.3 | Preparação e Apresentação Final do Projeto | Pacote de Trabalho |

## 2. Dicionário da EAP

O Dicionário da EAP apresenta o detalhamento dos pacotes de trabalho, descrevendo as atividades previstas, os resultados esperados e a rastreabilidade com os requisitos e documentos de referência do projeto.

| Código | Pacote de Trabalho | Descrição da Entrega / Atividades | Rastreabilidade |
|---|---|---|---|
| 1.1.1 | Iniciação e TAP | Elaboração e validação do Termo de Abertura do Projeto, contemplando justificativa, objetivos, premissas, restrições e riscos iniciais. | DOC-01 – Termo de Abertura do Projeto |
| 1.1.2 | Plano de Gerenciamento | Definição das diretrizes de integração, escopo, cronograma, custos, recursos, qualidade, comunicação, riscos e mudanças. | Plano de Gerenciamento do Projeto (PGP) |
| 1.1.3 | Escopo e EAP | Formalização da Declaração de Escopo, critérios de aceitação, exclusões, decomposição hierárquica da EAP e respectivo Dicionário. | DOC-02 – Declaração de Escopo; DOC-03 – EAP |
| 1.1.4 | Custos, Gantt e RACI | Elaboração da estimativa de custos, cronograma em gráfico de Gantt e matriz de responsabilidades dos sete integrantes da equipe. | Planejamento de custos, cronograma e recursos |
| 1.1.5 | Matriz de Riscos | Identificação qualitativa dos riscos, considerando probabilidade e impacto, e elaboração de respostas preventivas e corretivas. | DOC-01 – Riscos iniciais; Matriz de Riscos do Projeto |
| 1.2.1 | Especificação (ERS) | Documentação dos requisitos funcionais, requisitos não funcionais e regras de negócio, incluindo a definição das prioridades do escopo. | Documento de Requisitos de Software (RF01–RF22, RNF01–RNF09 e RN01–RN07) |
| 1.2.2 | Mapeamento de Formulários | Levantamento dos campos, tipos de dados, obrigatoriedade e regras de validação dos formulários de referência da Defesa Civil. | RF11, RF12 e RN05 |
| 1.2.3 | Prototipação UI/UX | Elaboração das telas e dos fluxos de navegação mobile, priorizando clareza, simplicidade e adaptação a diferentes resoluções. | RNF01 e RNF07 |
| 1.3.1 | Arquitetura e Setup | Configuração do ambiente de desenvolvimento mobile, controle de versão, modelagem de dados e isolamento de sistemas oficiais. | RNF02, RNF04, RNF05, RNF06 e RNF09 |
| 1.3.2 | Autenticação e Usuários | Implementação de cadastro, login, logout, controle de sessão e funcionalidades administrativas de gestão de contas e permissões. | RF01–RF10, RN01 e RN03 |
| 1.3.3 | Simulador de Formulários | Desenvolvimento dos formulários interativos, mecanismos de validação de inconsistências, feedback de erros e envio simulado. | RF11–RF15, RN04, RN05, RN07 e RNF06–RNF08 |
| 1.3.4 | Histórico de Tentativas | Armazenamento das simulações realizadas, associadas aos usuários quando aplicável, e consulta de resultados e tentativas anteriores. | RF16–RF18 e RN06 |
| 1.3.5 | Módulo de Comunicados | Implementação das funcionalidades de criação, edição e exclusão de comunicados por administradores, além de sua exibição aos operadores. | RF19–RF22 e RN02 |
| 1.4.1 | Testes Funcionais | Elaboração e execução de casos de teste que contemplem os fluxos de usuário, perfis de acesso e regras de negócio da simulação. | RF01–RF22 e RN01–RN07 |
| 1.4.2 | Usabilidade e Desempenho | Verificação da responsividade em dispositivos e emuladores disponíveis, clareza da interface e medição do tempo de resposta das principais operações. | RNF01, RNF03 e RNF07 |
| 1.4.3 | Correção e Homologação | Registro e correção de falhas identificadas durante os testes e validação interna do protótipo funcional antes da entrega. | Resultados dos testes e critérios de aceitação do DOC-02 |
| 1.5.1 | Consolidação Documental | Revisão cruzada e organização final dos artefatos gerenciais e técnicos produzidos durante o projeto. | DOC-01, DOC-02, DOC-03 e demais documentos do projeto |
| 1.5.2 | Lições Aprendidas | Registro estruturado das experiências, dificuldades enfrentadas, boas práticas e recomendações para trabalhos futuros. | Relatório de Encerramento e Lições Aprendidas |
| 1.5.3 | Apresentação Final | Preparação do roteiro, dos materiais de apoio e da demonstração do protótipo mobile para avaliação docente. | DOC-01 – Objetivo e prazo do projeto; DOC-02 – Critérios de aceitação |

## 3. Observações sobre a EAP

- A EAP organiza o trabalho do projeto em cinco entregas principais e 19 pacotes de trabalho.
- Os pacotes de trabalho representam unidades de planejamento e acompanhamento, permitindo identificar atividades, responsáveis, prazos e resultados esperados.
- A rastreabilidade relaciona os pacotes de trabalho aos requisitos de software e aos documentos de gerenciamento.
- A inclusão de um pacote na EAP representa trabalho previsto no planejamento, não necessariamente uma atividade já concluída.
- A implementação efetiva das funcionalidades deverá respeitar as prioridades, os recursos disponíveis e os critérios estabelecidos na Declaração de Escopo.
- A estimativa de custos permanece pendente de levantamento e consolidação dos recursos efetivamente utilizados.
- Alterações no escopo ou na decomposição do trabalho deverão ser registradas e avaliadas conforme as diretrizes de gerenciamento do projeto.

---

**Documentos de referência:**
- DOC-01 – Termo de Abertura do Projeto.
- DOC-02 – Declaração de Escopo do Projeto.
- Documento de Requisitos de Software – Projeto Defesa Civil Treinamento Digital Mobile.