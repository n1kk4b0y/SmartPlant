# Registro de execução por caso

Os registros abaixo combinam o resultado do Playwright com as anotações de cada caso. Imagens e rastros ficaram no pacote privado. Os horários dos arquivos JSON estão em UTC.

[Execução local](local/resumo.json) · [Supabase](supabase/resumo.json) · [Rodada inicial](antes/resumo.json)

## CT01

**Aprovado** · Supabase · 32775 ms · ST01 · HU01

Perfil Voluntário e seis leituras HTTP bem-sucedidas antes e após recarregar. Espaços sem controles de escrita. Após sair, retornou ao login inclusive ao recarregar.

[Procedimento e expectativa](../CASOS.md#ct01) · [Código](../../smart_plant/tests/supabase.real.js#L5)

## CT02

**Aprovado** · Local · 7112 ms · ST01 · HU01

O perfil persistiu até a saída. Após recarregar, o navegador continuou na tela de entrada.

[Procedimento e expectativa](../CASOS.md#ct02) · [Código](../../smart_plant/tests/01-acesso.spec.js#L3)

## CT03

**Aprovado** · Local · 2254 ms · ST01 · HU01

Mensagem genérica de credencial incorreta. Nenhuma navegação interna visível.

[Procedimento e expectativa](../CASOS.md#ct03) · [Código](../../smart_plant/tests/01-acesso.spec.js#L14)

## CT04

**Aprovado** · Local · 1442 ms · ST01 · HU01

O navegador sinalizou formato inválido e não enviou a solicitação de login.

[Procedimento e expectativa](../CASOS.md#ct04) · [Código](../../smart_plant/tests/01-acesso.spec.js#L20)

## CT05

**Aprovado** · Local · 2388 ms · ST01 · HU01

A sessão sem perfil exibiu o aviso de acesso e a opção de saída, sem abrir o painel.

[Procedimento e expectativa](../CASOS.md#ct05) · [Código](../../smart_plant/tests/01-acesso.spec.js#L29)

## CT06

**Aprovado** · Local · 3619 ms · ST02 · HU03

Validação do navegador (rangeUnderflow). 0 envios e 2 espaços.

[Procedimento e expectativa](../CASOS.md#ct06) · [Código](../../smart_plant/tests/02-espacos.spec.js#L23)

## CT07

**Aprovado** · Local · 4577 ms · ST02 · HU03

Um novo espaço persistiu após recarregar. Área no banco local = 0.01.

[Procedimento e expectativa](../CASOS.md#ct07) · [Código](../../smart_plant/tests/02-espacos.spec.js#L23)

## CT08

**Aprovado** · Local · 5512 ms · ST02 · HU03

Um novo espaço persistiu após recarregar. Área no banco local = 0.02.

[Procedimento e expectativa](../CASOS.md#ct08) · [Código](../../smart_plant/tests/02-espacos.spec.js#L23)

## CT09

**Aprovado** · Local · 8905 ms · ST02 · HU03

Um novo espaço persistiu após recarregar. Área no banco local = 999999.98.

[Procedimento e expectativa](../CASOS.md#ct09) · [Código](../../smart_plant/tests/02-espacos.spec.js#L23)

## CT10

**Aprovado** · Local · 5971 ms · ST02 · HU03

Um novo espaço persistiu após recarregar. Área no banco local = 999999.99.

[Procedimento e expectativa](../CASOS.md#ct10) · [Código](../../smart_plant/tests/02-espacos.spec.js#L23)

## CT11

**Aprovado** · Local · 5556 ms · ST02 · HU03

Validação do navegador (rangeOverflow). 0 envios e 2 espaços.

[Procedimento e expectativa](../CASOS.md#ct11) · [Código](../../smart_plant/tests/02-espacos.spec.js#L23)

## CT12

**Aprovado** · Local · 5000 ms · ST02 · HU03

Validação do navegador (stepMismatch). 0 envios e 2 espaços.

[Procedimento e expectativa](../CASOS.md#ct12) · [Código](../../smart_plant/tests/02-espacos.spec.js#L23)

## CT13

**Aprovado** · Local · 5380 ms · ST02 · HU03

Um novo espaço persistiu após recarregar. Área no banco local = NULL.

[Procedimento e expectativa](../CASOS.md#ct13) · [Código](../../smart_plant/tests/02-espacos.spec.js#L23)

## CT14

**Aprovado** · Local · 3295 ms · ST02 · HU03

Após salvar, havia 2 espaços. Mensagem da tela “Preencha o campo Nome com um valor válido.”

[Procedimento e expectativa](../CASOS.md#ct14) · [Código](../../smart_plant/tests/02-espacos.spec.js#L49)

## CT15

**Aprovado** · Local · 4399 ms · ST02 · HU03

A nova localização permaneceu após recarregar. As duas atividades vinculadas permaneceram idênticas.

[Procedimento e expectativa](../CASOS.md#ct15) · [Código](../../smart_plant/tests/02-espacos.spec.js#L58)

## CT16

**Aprovado** · Local · 3431 ms · ST02 · HU03

O voluntário recebeu aviso de consulta, sem botões de cadastro, edição ou exclusão.

[Procedimento e expectativa](../CASOS.md#ct16) · [Código](../../smart_plant/tests/02-espacos.spec.js#L74)

## CT17

**Reprovado** · Local · 9655 ms · ST02 · HU03

A tela de espaços não exibiu Novo registro para o coordenador.

[Procedimento e expectativa](../CASOS.md#ct17) · [Código](../../smart_plant/tests/02-espacos.spec.js#L82)

## CT18

**Aprovado** · Local · 2994 ms · ST03 · HU05

A seleção reduziu quatro atividades a duas. A busca ALTA deixou apenas Plantar couve, com data, prioridade e situação.

[Procedimento e expectativa](../CASOS.md#ct18) · [Código](../../smart_plant/tests/03-consulta.spec.js#L8)

## CT19

**Aprovado** · Local · 3536 ms · ST03 · HU05

A mensagem de lista vazia apareceu com zero linhas. Limpar a busca restaurou as quatro atividades.

[Procedimento e expectativa](../CASOS.md#ct19) · [Código](../../smart_plant/tests/03-consulta.spec.js#L17)

## CT20

**Aprovado** · Local · 2651 ms · ST03 · HU05

A data retornou apenas Podar lavanda. Ao trocar o termo por Cancelada, restou Reunir equipe.

[Procedimento e expectativa](../CASOS.md#ct20) · [Código](../../smart_plant/tests/03-consulta.spec.js#L27)

## CT21

**Aprovado** · Local · 3967 ms · ST04 · HU06

Somente Plantar couve mudou de Pendente para Aceita. A nova situação persistiu e a opção Aceitar desapareceu.

[Procedimento e expectativa](../CASOS.md#ct21) · [Código](../../smart_plant/tests/04-aceite.spec.js#L4)

## CT22

**Aprovado** · Local · 1940 ms · ST04 · HU06

A linha Limpar canteiro permaneceu em Concluída, sem ações para mudar a situação e sem solicitações de escrita.

[Procedimento e expectativa](../CASOS.md#ct22) · [Código](../../smart_plant/tests/04-aceite.spec.js#L18)

## CT23

**Aprovado** · Local · 2475 ms · ST04 · HU06

A linha Reunir equipe permaneceu em Cancelada, sem ações para mudar a situação e sem solicitações de escrita.

[Procedimento e expectativa](../CASOS.md#ct23) · [Código](../../smart_plant/tests/04-aceite.spec.js#L18)

## CT24

**Aprovado** · Local · 2387 ms · ST04 · HU06

O aplicativo avisou sobre conflito e recarregou a situação Cancelada. O aceite não sobrescreveu o cancelamento.

[Procedimento e expectativa](../CASOS.md#ct24) · [Código](../../smart_plant/tests/04-aceite.spec.js#L26)

## CT25

**Aprovado** · Local · 4491 ms · ST05 · HU07

Apenas a situação de 16/12/2026 mudou para Concluída. A rotina e as outras três ocorrências foram preservadas após recarregar.

[Procedimento e expectativa](../CASOS.md#ct25) · [Código](../../smart_plant/tests/05-regas.spec.js#L6)

## CT26

**Aprovado** · Local · 5286 ms · ST05 · HU07

Apenas a situação de 14/12/2026 mudou para Concluída. A rotina e as outras três ocorrências foram preservadas após recarregar.

[Procedimento e expectativa](../CASOS.md#ct26) · [Código](../../smart_plant/tests/05-regas.spec.js#L6)

## CT27

**Aprovado** · Local · 2954 ms · ST05 · HU07

As quatro regas estavam visíveis ao voluntário, sem comandos de alteração.

[Procedimento e expectativa](../CASOS.md#ct27) · [Código](../../smart_plant/tests/05-regas.spec.js#L26)

## CT28

**Aprovado** · Local · 2016 ms · ST05 · HU07

A ocorrência cancelada ficou sem a ação Concluir. A ocorrência pendente de controle exibiu a ação.

[Procedimento e expectativa](../CASOS.md#ct28) · [Código](../../smart_plant/tests/05-regas.spec.js#L34)

## CT29

**Reprovado** · Local · 1579 ms · ST05 · HU07

Com um clique e sem informar descrição ou data efetiva, a situação no banco local ficou Concluída.

[Procedimento e expectativa](../CASOS.md#ct29) · [Código](../../smart_plant/tests/05-regas.spec.js#L43)

## CT30

**Aprovado** · Supabase · 1042 ms · ST03 · HU05

A lista passou de 21 linhas a zero e exibiu a mensagem de busca vazia. Limpar a pesquisa restaurou a quantidade inicial.

[Procedimento e expectativa](../CASOS.md#ct30) · [Código](../../smart_plant/tests/supabase.real.js#L115)

## CT31

**Aprovado** · Supabase · 1406 ms · ST04 · HU06

11 encerradas sem ação. As 7 pendentes exibiram Aceitar, sem clicar.

[Procedimento e expectativa](../CASOS.md#ct31) · [Código](../../smart_plant/tests/supabase.real.js#L128)

## CT32

**Aprovado** · Supabase · 1138 ms · ST05 · HU07

22 ocorrências exibidas sem controles de escrita para o voluntário.

[Procedimento e expectativa](../CASOS.md#ct32) · [Código](../../smart_plant/tests/supabase.real.js#L140)

## CT33

**Aprovado** · Local · 5463 ms · ST03 · HU05

A busca por couve reduziu as quatro atividades a uma linha com Plantar couve.

[Procedimento e expectativa](../CASOS.md#ct33) · [Código](../../smart_plant/tests/ao-vivo.spec.js#L3)
