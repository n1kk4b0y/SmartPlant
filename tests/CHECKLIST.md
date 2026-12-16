# Conferência da atividade de Engenharia de Software

A atividade pede testes de sistema sobre três a cinco funcionalidades. A equipe escolheu cinco e executou 33 casos de sistema pelo Playwright. Os seis testes unitários são adicionais.

| Item do enunciado | Situação | Onde conferir |
|---|---|---|
| Selecionar funcionalidades, histórias e critérios | Atendido | [Plano](PLANO.md) com HU01, HU03, HU05, HU06 e HU07 e os critérios selecionados |
| Especificar casos válidos e inválidos | Atendido | [CT01 a CT33](CASOS.md), com entradas, pré-condições, ação e resultados |
| Justificar classes de equivalência e análise de valores-limite | Atendido | [Derivação](PLANO.md#derivação-dos-casos) e CT06 a CT14, incluindo os vizinhos de 0,01 e 999.999,99 m² |
| Organizar suítes e procedimentos | Atendido | ST01 a ST05 e [PT01 a PT05](PLANO.md#procedimentos) |
| Implementar e executar testes funcionais no Playwright | Atendido | [Scripts](../smart_plant/tests), [configuração](../smart_plant/playwright.config.js) e [instruções](README.md) |
| Executar manualmente o que não foi automatizado | Não se aplica aos casos selecionados | Todos os 33 foram automatizados. As reprovações são resultados de verificações executadas. |
| Relatar esperado, obtido, falhas, retestes e evidências | Atendido | [Relatório](RELATORIO.md), [resultados individuais](evidencias/registro.md) e JSON por ambiente |
| Testes unitários opcionais | Atendido | [UT01 a UT06](../smart_plant/unit/validacao.test.mjs) e [execução](evidencias/unitarios.txt) |
| Matriz de rastreabilidade opcional | Atendido | [Tabela navegável](MATRIZ.md) e [CSV](MATRIZ.csv) com história, requisito, critério, procedimento, caso, script e evidência |
| Disponibilizar artefatos no GitHub e organizar a página Testes | Atendido | [Repositório](https://github.com/n1kk4b0y/SmartPlant/tree/main/tests) e [Wiki Testes](https://github.com/n1kk4b0y/SmartPlant/wiki/Testes) |
| Acompanhar tarefas no Kanban | Atendido | [Quadro do projeto](https://github.com/users/n1kk4b0y/projects/4) e issues [#10](https://github.com/n1kk4b0y/SmartPlant/issues/10), [#11](https://github.com/n1kk4b0y/SmartPlant/issues/11), [#12](https://github.com/n1kk4b0y/SmartPlant/issues/12) e [#13](https://github.com/n1kk4b0y/SmartPlant/issues/13) |

## Limites da avaliação

Os casos usam o aplicativo React em um servidor local. Quatro validam o acesso e as consultas ao Supabase real. Nos outros 29, os serviços de autenticação e REST são simulados e o PostgreSQL em memória executa as gravações. O conjunto não comprova as políticas de escrita em produção.

As verificações CT17 e CT29 falharam. A equipe deve discutir a permissão de cadastro do coordenador e os campos obrigatórios para conclusão de rega. Essas duas divergências estão registradas no [relatório](RELATORIO.md#divergências-abertas).