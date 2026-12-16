# Testes

[Guia do aplicativo](https://github.com/n1kk4b0y/SmartPlant/wiki/SmartPlant) · [Plano do projeto](https://github.com/n1kk4b0y/SmartPlant/wiki) · [Relatório completo](https://github.com/n1kk4b0y/SmartPlant/blob/main/tests/RELATORIO.md) · [Kanban](https://github.com/users/n1kk4b0y/projects/4)

Em **15/12/2026**, a equipe executou **33 testes de sistema com Playwright**. Passaram **31**, falharam **2** e nenhum foi ignorado. Os **seis testes unitários** passaram e são contados à parte. A [versão avaliada](https://github.com/n1kk4b0y/SmartPlant/commit/9ce84390308959b19f41adfef1f899ca68b8c2fd) rodou localmente no Chromium.

## Cobertura por funcionalidade

| Suíte e história | Verificação | Aprovados | Reprovados |
|---|---|---:|---:|
| ST01, HU01 | Acesso e sessão | 5 | 0 |
| ST02, HU03 | Cadastro, edição e validações de espaços | 11 | 1 |
| ST03, HU05 | Consulta na lista geral de atividades | 5 | 0 |
| ST04, HU06 | Aceite e proteção contra mudança concorrente | 5 | 0 |
| ST05, HU07 | Conclusão individual das regas | 5 | 1 |
| **Total** | **5 funcionalidades** | **31** | **2** |

Nos **29 testes locais**, o navegador usa a interface React, serviços simulados de autenticação e API e um PostgreSQL em memória. Houve 27 aprovações e duas falhas. Os **quatro casos com Supabase real** (CT01, CT30, CT31 e CT32) passaram com uma conta de voluntário e as escritas nas tabelas bloqueadas. A autorização de escrita por perfil continua fora dessa verificação.

## Como demonstrar no computador

Com Node.js 24 e npm instalados, abra o terminal na raiz do repositório e execute uma linha por vez.

```sh
cd smart_plant
npm ci
npx playwright install chromium
npm run test:demo
```

O [CT33](https://github.com/n1kk4b0y/SmartPlant/blob/main/smart_plant/tests/ao-vivo.spec.js) abre o navegador, confere quatro atividades, busca **couve** e exige uma única linha com **Plantar couve**. O Playwright inicia a aplicação local. Para demonstrar uma gravação, use o ambiente controlado. O comando `npm run dev` acessa a base principal.

| Dentro de `smart_plant` | Resultado esperado na versão avaliada |
|---|---|
| `npx playwright test -g CT07 --headed` | Cadastra 0,01 m² e confirma a persistência após recarregar. |
| `npx playwright test -g CT25 --headed` | Conclui uma rega e preserva a rotina e as outras ocorrências. |
| `npm run test:ui` | Permite escolher um caso e inspecionar seus passos. |
| `npm test` | Executa os 29 casos locais. CT17 e CT29 reprovam na versão avaliada. |
| `npm run relatorio` | Abre o relatório HTML da última execução local, inclusive se foi filtrada. |
| `npm run test:unit` | Executa os seis testes da validação de campos obrigatórios. |

## Falhas, correções e retestes

- [CT17](https://github.com/n1kk4b0y/SmartPlant/blob/main/tests/CASOS.md#ct17) — A HU03 prevê cadastro pelo coordenador. A interface não exibe **Novo registro** para esse perfil. A decisão de acesso está na [issue #21](https://github.com/n1kk4b0y/SmartPlant/issues/21).
- [CT29](https://github.com/n1kk4b0y/SmartPlant/blob/main/tests/CASOS.md#ct29) — O sistema concluiu a rega sem solicitar descrição e data efetiva. A [issue #22](https://github.com/n1kk4b0y/SmartPlant/issues/22) registra o que validar no reteste.
- [CT11 e CT14](https://github.com/n1kk4b0y/SmartPlant/blob/main/tests/RELATORIO.md#validacoes) — O formulário passou a barrar 1.000.000 m² e nomes formados apenas por espaços. Os retestes passaram localmente. A verificação da versão publicada está na [issue #23](https://github.com/n1kk4b0y/SmartPlant/issues/23).

**Técnicas de teste.** Uma entrada preenchida e uma composta só de espaços representam classes de equivalência diferentes. Para a área opcional, os testes cobrem o campo vazio, 0, 0,01, 0,02, 999.999,98, 999.999,99 e 1.000.000 m². O teste de área zero passa quando o formulário bloqueia o envio.

## Planejamento e execução

- [Plano, histórias, critérios, classes de equivalência, limites e procedimentos](https://github.com/n1kk4b0y/SmartPlant/blob/main/tests/PLANO.md)
- [Casos com entradas, resultado esperado e obtido](https://github.com/n1kk4b0y/SmartPlant/blob/main/tests/CASOS.md)
- [Suítes e scripts Playwright](https://github.com/n1kk4b0y/SmartPlant/tree/main/smart_plant/tests)
- [Instalação e repetição dos testes](https://github.com/n1kk4b0y/SmartPlant/blob/main/tests/README.md)

## Evidências

- [Relatório, falhas e retestes](https://github.com/n1kk4b0y/SmartPlant/blob/main/tests/RELATORIO.md)
- [Matriz de rastreabilidade](https://github.com/n1kk4b0y/SmartPlant/blob/main/tests/MATRIZ.md)
- [Dados de execução por ambiente](https://github.com/n1kk4b0y/SmartPlant/tree/main/tests/evidencias)
- [Relatório em PDF](https://github.com/n1kk4b0y/SmartPlant/blob/main/tests/SmartPlant-Relatorio.pdf)
- [Seis testes unitários aprovados](https://github.com/n1kk4b0y/SmartPlant/blob/main/tests/evidencias/unitarios.txt)
- [Checklist da atividade](https://github.com/n1kk4b0y/SmartPlant/blob/main/tests/CHECKLIST.md)

## Acompanhamento

[Quadro do projeto](https://github.com/users/n1kk4b0y/projects/4) · [Planejamento](https://github.com/n1kk4b0y/SmartPlant/issues/10) · [Automação](https://github.com/n1kk4b0y/SmartPlant/issues/11) · [Execução](https://github.com/n1kk4b0y/SmartPlant/issues/12) · [Documentação](https://github.com/n1kk4b0y/SmartPlant/issues/13)
