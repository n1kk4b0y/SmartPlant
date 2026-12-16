# Relatório de execução do SmartPlant

**15 de dezembro de 2026 • Engenharia de Software • IFRJ Campus Niterói**

Foram executados **33 casos distintos em cinco funcionalidades**. Passaram 31 (93,94%) e falharam 2. Não houve casos ignorados. A validação do formulário resolveu duas outras falhas encontradas na execução inicial. O total considera uma vez cada caso na versão final.

| Suíte | Função | Aprovados | Reprovados | Pendência |
|---|---|---:|---:|---|
| ST01 | Acesso e sessão | 5 | 0 | — |
| ST02 | Espaços verdes | 11 | 1 | CT17 |
| ST03 | Consulta de atividades | 5 | 0 | — |
| ST04 | Aceite de atividades | 5 | 0 | — |
| ST05 | Conclusão de regas | 5 | 1 | CT29 |
| **Total** | **5 funcionalidades** | **31** | **2** | |

[Especificação e resultados por caso](CASOS.md) · [Matriz de rastreabilidade](MATRIZ.md) · [Plano e procedimentos](PLANO.md)

## Versão e escopo

A [versão executada](https://github.com/n1kk4b0y/SmartPlant/commit/9ce84390308959b19f41adfef1f899ca68b8c2fd) inclui o caso de demonstração CT33. A rodada anterior tinha 32 casos. A nova execução cobre 29 casos locais e quatro com o serviço real. Os testes unitários são contabilizados à parte.

## O que foi verificado

- **Quatro casos de integração real**. O CT01 confirmou o login de voluntário, a consulta das seis tabelas antes e depois de recarregar, a restrição dos comandos de espaço e a saída. CT30, CT31 e CT32 verificaram o filtro vazio e os controles por situação e perfil. Os quatro passaram. As requisições de escrita nas tabelas estavam bloqueadas no teste.
- **29 casos em ambiente controlado**. O navegador executou a interface React e o SDK. Os serviços de autenticação e REST foram simulados. Um PostgreSQL em memória com o esquema do projeto efetivou as gravações. Foram 27 aprovações e duas reprovações. Uma alteração concorrente simulada cancelou a atividade antes do aceite e o aplicativo preservou o cancelamento.
- A consulta de catálogo confirmou RLS habilitada nas seis tabelas. A verificação de botões reflete a interface. Nenhuma conclusão sobre bloqueio de escrita pela API deve ser extraída desse resultado.

## Testes unitários

A função [erroCampoObrigatorio](../smart_plant/validacao.mjs) passou nos seis [casos unitários](../smart_plant/unit/validacao.test.mjs). UT01, UT02 e UT03 verificam vazio, espaços e tabulação com quebra de linha. UT04, UT05 e UT06 cobrem texto válido, campo opcional e valor booleano falso. [Conferir a saída do Node.js](evidencias/unitarios.txt).

## Divergências abertas

### F01 · CT17 · HU03 · Cadastro pelo coordenador

**Impacto alto para a coordenação.** Autenticar um coordenador local e abrir Espaços verdes. A HU03 prevê cadastro, mas a tela não mostra Novo registro. Em `src.jsx`, a regra `manages` exclui espaços e pessoas do conjunto gerenciado pelo coordenador. O bloqueio também pode representar uma decisão de acesso mais recente.

**Ação sugerida.** Confirmar com a equipe quem deve cadastrar espaços. Se a HU03 prevalecer, alinhar interface e políticas de escrita, definir o escopo do coordenador e testar autorizações positivas e negativas em homologação. Se o acesso atual for a regra aprovada, atualizar a história e sua rastreabilidade. A execução não modificou as permissões.

### F02 · CT29 · HU07 · Conclusão sem descrição e data efetiva

**Impacto alto na rastreabilidade.** Como bolsista, abrir a ocorrência pendente de 16/12/2026 e clicar em Concluir. A HU07 exige descrição e data efetiva. A interface mudou imediatamente a situação para Concluída. A consulta local confirmou a alteração sem coleta dos dados.

**Ação sugerida.** Definir a persistência da execução com a equipe de banco, validar os campos ao salvar e garantir que a API confira o responsável. Acrescentar os casos de descrição vazia, data ausente e envio válido. A divergência é relacionada à DT-04, registrada pela equipe. CT25 e CT26 comprovam a independência de cada rega e não validam esses campos.

<a id="validacoes"></a>

## Validações corrigidas e retestadas

| Caso | Antes | Alteração e resultado |
|---|---|---|
| CT11 | O formulário enviou 1.000.000,00 m². PostgreSQL recusou e a interface exibiu “numeric field overflow”. | Definido limite de 999.999,99 m² conforme NUMERIC(8,2). No reteste o navegador bloqueou o envio e a base permaneceu com dois espaços. |
| CT14 | O nome com três espaços criou um terceiro registro sem nome legível. | O formulário rejeita campo obrigatório composto somente de espaços e informa o nome do campo. O reteste manteve dois registros. |

A mensagem de erro do modal recebeu a função acessível de alerta. A correção já está em [src.jsx](../smart_plant/src.jsx) e [validacao.mjs](../smart_plant/validacao.mjs). Foram preservadas as tabelas, as chaves, as políticas e os perfis. A primeira tentativa de integração encontrou um problema de rede. O encaminhamento pela rede de Node permitiu a execução real. Durante o ajuste do adaptador local, uma data das 9h foi convertida para 12h. A serialização passou a ser feita pelo PostgreSQL, mantendo a expectativa original de 9h. CT18 passou em uma instalação limpa.

## Evidências auditáveis

[Rodada inicial de CT11 e CT14](evidencias/antes/resumo.json) · [Execução local completa](evidencias/local/resumo.json) · [Execução real](evidencias/supabase/resumo.json)

As datas nos registros JSON estão em UTC. O horário local da execução foi o de Brasília, em 15/12/2026. Os arquivos registram duração, resultado e observação por caso. O pacote privado contém ainda as capturas e os relatórios HTML. Os resumos publicados não incluem credenciais. A meta de regressão é eliminar as duas reprovações após decisão da equipe e nova execução completa.
