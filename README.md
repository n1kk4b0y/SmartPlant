# SmartPlant

**Sistema Web para Gestão de Espaços Verdes do IFRJ — Campus Niterói**

O SmartPlant é um sistema Web desenvolvido com a proposta de facilitar a gestão, organização e monitoramento dos espaços verdes do Instituto Federal do Rio de Janeiro (IFRJ), Campus Niterói, incluindo hortas e jardins.

A plataforma busca centralizar informações, organizar atividades e facilitar a colaboração entre servidores, estudantes, bolsistas e voluntários responsáveis pela manutenção desses espaços.

## Objetivo da Solução

Desenvolver uma solução digital que permita gerenciar os espaços verdes do IFRJ de maneira organizada e colaborativa, centralizando o cadastro de usuários, o gerenciamento de participantes, a distribuição de responsabilidades, o agendamento de atividades e o acompanhamento das tarefas realizadas.

O sistema busca solucionar problemas relacionados à organização descentralizada das atividades, proporcionando maior transparência, controle e continuidade na manutenção das hortas e jardins da instituição.

## Integrantes da Equipe

Projeto desenvolvido por estudantes do curso de Bacharelado em Engenharia de Computação do IFRJ — Campus Niterói.

| Integrante |
|:---|
| Davi Marchon |
| Pedro Rocha |
| Fábio Costa |
| Callebe Araujo |

## Principais Tecnologias Previstas

As principais tecnologias e ferramentas previstas para o desenvolvimento do projeto são:

- **HTML5:** estruturação das páginas da aplicação.
- **CSS3:** estilização e responsividade das interfaces.
- **JavaScript:** implementação das funcionalidades e interações.
- **Git:** controle de versão do código-fonte.
- **GitHub:** hospedagem do repositório e colaboração entre os integrantes.
- **GitHub Issues:** gerenciamento de tarefas, requisitos e problemas.
- **GitHub Projects:** planejamento e acompanhamento do desenvolvimento.
- **GitHub Wiki:** documentação técnica do projeto.

*Observação: as tecnologias específicas de frontend, backend e banco de dados serão definidas conforme as decisões de implementação do projeto.*

## Organização Geral do Repositório

O repositório está organizado para facilitar o armazenamento, a localização, a manutenção e o versionamento dos artefatos produzidos durante o desenvolvimento.

```text
SmartPlant/
│
├── README.md
│
├── docs/
│   ├── requisitos.md
│   ├── documentacao-tecnica.md
│   └── referencias/
│
├── modelos/
│   ├── diagramas/
│   ├── arquitetura/
│   └── banco-de-dados/
│
├── src/
│   ├── frontend/
│   └── backend/
│
├── database/
│   └── scripts/
│
├── tests/
│
└── .gitignore
```

### Descrição dos diretórios

- **docs/**: documentação técnica, requisitos e materiais de referência.
- **modelos/**: diagramas, modelos de arquitetura, classes e banco de dados.
- **src/**: códigos-fonte da aplicação.
- **database/**: scripts e arquivos relacionados ao banco de dados.
- **tests/**: códigos e artefatos relacionados aos testes.
- **.gitignore**: definição dos arquivos e diretórios ignorados pelo Git.
- **README.md**: apresentação geral e informações do projeto.

*A estrutura poderá ser adaptada conforme a evolução e as necessidades do desenvolvimento.*

## Principais Funcionalidades Previstas

O SmartPlant será dividido em módulos que contemplam as principais necessidades de gerenciamento dos espaços verdes:

1. **Contas, vínculos e permissões:** cadastro, autenticação e gerenciamento dos usuários e seus níveis de acesso.
2. **Gestão de espaços verdes:** cadastro de hortas e jardins, gerenciamento de informações e associação de participantes.
3. **Agenda de atividades e regas:** programação de tarefas, definição de responsáveis, datas e horários.
4. **Execução e evidências:** registro de atividades realizadas, conclusão de tarefas e inclusão opcional de fotografias.
5. **Comunicação e notificações:** avisos sobre novas atribuições, alterações e atividades próximas do prazo.
6. **Monitoramento e indicadores:** acompanhamento de tarefas, histórico de atividades e indicadores de execução.
7. **Engajamento e reconhecimento:** possibilidade de implementação de pontos, selos e conquistas para incentivar a participação.

## Testes de sistema com Playwright

A suíte avalia cinco fluxos do SmartPlant. Os 29 casos locais usam PostgreSQL em memória e serviços de autenticação e REST simulados. Quatro casos adicionais consultam o Supabase real com um perfil de teste. Os seis testes unitários exercitam a validação dos campos obrigatórios.

[Wiki Testes](https://github.com/n1kk4b0y/SmartPlant/wiki/Testes) · [Guia de execução](tests/README.md) · [Relatório](tests/RELATORIO.md) · [Matriz](tests/MATRIZ.md) · [Checklist da atividade](tests/CHECKLIST.md)

Com Node.js 24 e npm, a partir da raiz do repositório, execute os comandos abaixo para demonstrar a busca por uma atividade.

```sh
cd smart_plant
npm ci
npx playwright install chromium
npm run test:demo
```

Use `npm test` para os 29 casos locais. Na rodada documentada, CT17 e CT29 revelaram divergências de requisitos. Para ver as evidências após a execução, rode `npm run relatorio`.

## Documentação e Gerenciamento do Projeto

Os recursos abaixo serão utilizados para documentar, organizar e acompanhar o desenvolvimento do SmartPlant:

- **Repositório GitHub:** [SmartPlant](https://github.com/n1kk4b0y/SmartPlant)
- **GitHub Wiki:** [Documentação do projeto](https://github.com/n1kk4b0y/SmartPlant/wiki)
- **GitHub Projects:** [Quadro Kamban/Projects](https://github.com/users/n1kk4b0y/projects/4)
- **Documentação técnica Engenharia de Software:** [documentação técnica](docs/Documentacao_Tecnica_Projeto_Gestao_espaco_verde.docx)
- **Documentação técnica Banco de dados 2:** [documentação técnica](docs/Documentacao_Tecnica_Projeto_Integrador_BDII_Espaço_Verde.docx)

## Versionamento e Colaboração

O desenvolvimento do projeto utilizará Git e GitHub para garantir o controle de versão e facilitar a colaboração entre os integrantes da equipe.

Serão adotadas as seguintes práticas:

- Registro das alterações por meio de commits.
- Utilização de mensagens claras e descritivas nos commits.
- Atualização frequente do repositório remoto.
- Organização das atividades por meio do GitHub Issues e Projects.
- Compartilhamento dos artefatos entre os integrantes.
- Não armazenamento de senhas, credenciais ou informações sensíveis no repositório.

## Status do Projeto

**Em desenvolvimento — MVP (Minimum Viable Product).**

O projeto encontra-se em fase de planejamento e desenvolvimento incremental, priorizando inicialmente o cadastro de usuários, o gerenciamento dos espaços verdes, a atribuição de tarefas e o registro das atividades realizadas.

---

**SmartPlant**

*Cultivando organização, colaboração e sustentabilidade por meio da tecnologia.*
