# SmartPlant

**Gestão de hortas e jardins do IFRJ Campus Niterói**

[Abrir o sistema](https://smartplant-ifrj.vercel.app/) · [Wiki do projeto](https://github.com/n1kk4b0y/SmartPlant/wiki) · [Guia de uso](https://github.com/n1kk4b0y/SmartPlant/wiki/SmartPlant) · [Testes](https://github.com/n1kk4b0y/SmartPlant/wiki/Testes) · [Kanban](https://github.com/users/n1kk4b0y/projects/4)

O SmartPlant reúne a equipe de cada espaço verde, as atividades e o calendário de regas. Em **Espaços verdes**, selecione **Ver espaço** para consultar membros, culturas, coordenação, tarefas e registros de rega da horta escolhida.

## O que a aplicação oferece

| Área | Funcionalidades |
|---|---|
| Visão geral | Contagens de espaços, membros ativos, atividades pendentes e regas pendentes ou atrasadas. |
| Pessoas e participações | Cadastro institucional, vínculo com o espaço e identificação de papel, início e situação. |
| Atividades | Busca, filtro por espaço, cadastro, aceite e conclusão conforme o perfil e a situação. |
| Regas | Cadastro de rotinas e controle individual de cada ocorrência por data. |

A interface usa React, JavaScript e Vite. O Supabase Auth autentica a conta e a função `smartplant_profile` consulta o perfil autorizado. O cadastro em **Pessoas** é independente do login. O PostgreSQL aplica políticas de segurança por linha (RLS). Consulte [perfis e modelo de dados](https://github.com/n1kk4b0y/SmartPlant/wiki/SmartPlant).

A atribuição individual, a lista pessoal de tarefas e as fotografias de campo estão no [planejamento](https://github.com/n1kk4b0y/SmartPlant/issues/18). Comunicação, lembretes, indicadores avançados e reconhecimento por pontos também fazem parte das evoluções previstas na [Wiki](https://github.com/n1kk4b0y/SmartPlant/wiki).

## Como executar

Use Node.js 24 com npm. A partir da raiz do projeto, prepare o ambiente e execute uma demonstração local com dados fictícios.

```sh
cd smart_plant
npm ci
npx playwright install chromium
npm run test:demo
```

O Playwright abre a aplicação e pesquisa **couve** entre quatro atividades. O cenário espera uma linha chamada **Plantar couve**. Não é preciso abrir o servidor manualmente.

> **Base principal.** Para abrir o aplicativo com uma conta autorizada, use `npm run dev` em `smart_plant`. Esse modo acessa o banco principal e as operações de gravação podem alterar registros reais. Para testes com escrita, prefira os cenários locais do Playwright. Mantenha senhas, chaves privadas e sessões fora do repositório.

## Testes e resultados

Na [execução de 15/12/2026](tests/RELATORIO.md), **31 de 33 testes de sistema passaram**. Dos 29 locais, 27 passaram. Os quatro com leitura do Supabase real passaram. Os seis testes unitários também passaram, em contagem separada.

| Comando em `smart_plant` | Finalidade |
|---|---|
| `npm test` | Executar os 29 testes locais. Na versão avaliada CT17 e CT29 falham. |
| `npm run test:ui` | Selecionar um teste e acompanhar suas etapas. |
| `npm run relatorio` | Consultar o relatório HTML da última execução local. |
| `npm run test:unit` | Verificar as regras dos campos obrigatórios. |

Os pontos em aberto são o [cadastro de espaços pelo coordenador](https://github.com/n1kk4b0y/SmartPlant/issues/21) e a [descrição e a data efetiva da rega](https://github.com/n1kk4b0y/SmartPlant/issues/22). A [conferência da versão na Vercel](https://github.com/n1kk4b0y/SmartPlant/issues/23) acompanha a publicação das validações de área máxima e nome em branco que passaram no reteste local.

[Guia de execução](tests/README.md) · [Plano](tests/PLANO.md) · [Casos e resultados](tests/CASOS.md) · [Matriz](tests/MATRIZ.md) · [Evidências](tests/evidencias/registro.md) · [Checklist](tests/CHECKLIST.md)

## Onde encontrar os artefatos

| Caminho | Conteúdo |
|---|---|
| [smart_plant](smart_plant/) | Aplicativo React, configuração do Vite, autenticação e acesso aos dados. |
| [smart_plant/tests](smart_plant/tests/) e [smart_plant/unit](smart_plant/unit/) | Scripts Playwright e testes unitários com Node.js. |
| [tests](tests/) | Planejamento, procedimentos, [relatório em PDF](tests/SmartPlant-Relatorio.pdf) e resultados versionados. |
| [docs](docs/) | [Histórias de usuário](docs/Hist%C3%B3rias%20de%20Usu%C3%A1rio), [casos de uso](docs/Casos%20de%20Uso) e [rastreabilidade](docs/Rastreabilidade). |
| [modelos](modelos/) e [database](database/) | Diagramas, esquema relacional e atividades de Banco de Dados II. |
| [Dívidas técnicas](D%C3%ADvidas%20t%C3%A9cnicas) | Situação das cinco dívidas e links para as respectivas tarefas. |

Documentação técnica de [Engenharia de Software](docs/Documentacao_Tecnica_Projeto_Gestao_espaco_verde.docx) e [Banco de Dados II](docs/Documentacao_Tecnica_Projeto_Integrador_BDII_Espa%C3%A7o_Verde.docx).

## Integrantes da Equipe

Projeto desenvolvido por estudantes do curso de Bacharelado em Engenharia de Computação do IFRJ — Campus Niterói.

| Integrante |
|:---|
| Davi Marchon |
| Pedro Rocha |
| Fábio Costa |
| Callebe Araujo |

A equipe organiza as entregas por issues, registra as mudanças em commits e acompanha a execução no [GitHub Projects](https://github.com/users/n1kk4b0y/projects/4).
