# Especificação e resultados por caso

As pré-condições comuns e os dados padrão estão no [plano](PLANO.md). Os casos repetidos após as correções têm o resultado final nesta página. [Consultar a rodada anterior](RELATORIO.md#validacoes).

## ST01 · Acesso e sessão

<a id="ct01"></a>

### CT01 · Acesso, seis leituras, sessão e saída no Supabase

**HU01 · RF01 · A1,A3 · ST01 / PT01**  

- **Técnica e ambiente** — CE válida · Supabase.
- **Pré-condição e dados** — Voluntário real autorizado, seis tabelas disponíveis.
- **Ação** — Entrar, recarregar, abrir Espaços, sair e recarregar novamente.
- **Esperado** — Painel e seis leituras em ambas as cargas. Espaços em modo consulta. Após sair, login obrigatório.
- **Obtido** — Perfil Voluntário e seis leituras HTTP bem-sucedidas antes e após recarregar. Espaços sem controles de escrita. Após sair, retornou ao login inclusive ao recarregar.
- **Aprovado** · 32775 ms · [Script](../smart_plant/tests/supabase.real.js#L5) · [Evidência](evidencias/registro.md#ct01)

<a id="ct02"></a>

### CT02 · Sessão válida e saída local

**HU01 · RF01 · A1,A3 · ST01 / PT01**  

- **Técnica e ambiente** — CE válida · Local.
- **Pré-condição e dados** — Voluntário local ativo.
- **Ação** — Entrar, atualizar, verificar o perfil, sair e atualizar.
- **Esperado** — Manter a sessão até sair. Depois, mostrar apenas o login.
- **Obtido** — O perfil persistiu até a saída. Após recarregar, o navegador continuou na tela de entrada.
- **Aprovado** · 7112 ms · [Script](../smart_plant/tests/01-acesso.spec.js#L3) · [Evidência](evidencias/registro.md#ct02)

<a id="ct03"></a>

### CT03 · Senha incorreta

**HU01 · RF01 · A2 · ST01 / PT01**  

- **Técnica e ambiente** — CE inválida · Local.
- **Pré-condição e dados** — Voluntário local e senha incorreta.
- **Ação** — Informar a senha invalida e tentar entrar.
- **Esperado** — Informar “E-mail ou senha incorretos.” sem abrir o painel.
- **Obtido** — Mensagem genérica de credencial incorreta. Nenhuma navegação interna visível.
- **Aprovado** · 2254 ms · [Script](../smart_plant/tests/01-acesso.spec.js#L14) · [Evidência](evidencias/registro.md#ct03)

<a id="ct04"></a>

### CT04 · E-mail malformado

**HU01 · RF01 · A2 · ST01 / PT01**  

- **Técnica e ambiente** — CE inválida · Local.
- **Pré-condição e dados** — E-mail sem-arroba e senha exemplo.
- **Ação** — Preencher ambos os campos e clicar em Entrar.
- **Esperado** — Navegador indica formato inválido antes de chamar a autenticação.
- **Obtido** — O navegador sinalizou formato inválido e não enviou a solicitação de login.
- **Aprovado** · 1442 ms · [Script](../smart_plant/tests/01-acesso.spec.js#L20) · [Evidência](evidencias/registro.md#ct04)

<a id="ct05"></a>

### CT05 · Conta sem perfil autorizado

**HU01 · RF01 · A2 · ST01 / PT01**  

- **Técnica e ambiente** — CE inválida · Local.
- **Pré-condição e dados** — Conta local semperfil.
- **Ação** — Entrar com sessão válida sem perfil reconhecido.
- **Esperado** — Avisar sobre o perfil, permitir sair e manter o painel inacessível.
- **Obtido** — A sessão sem perfil exibiu o aviso de acesso e a opção de saída, sem abrir o painel.
- **Aprovado** · 2388 ms · [Script](../smart_plant/tests/01-acesso.spec.js#L29) · [Evidência](evidencias/registro.md#ct05)

## ST02 · Cadastro e edição de espaços

<a id="ct06"></a>

### CT06 · Área 0

**HU03 · RF02 · E3 · ST02 / PT02**  

- **Técnica e ambiente** — AVL inferior − · Local.
- **Pré-condição e dados** — Admin • 0,00 m².
- **Ação** — Executar o cadastro padrão com zero.
- **Esperado** — Bloquear antes do envio. Manter dois espaços.
- **Obtido** — Validação do navegador (rangeUnderflow). 0 envios e 2 espaços.
- **Aprovado** · 3619 ms · [Script](../smart_plant/tests/02-espacos.spec.js#L23) · [Evidência](evidencias/registro.md#ct06)

<a id="ct07"></a>

### CT07 · Área 0.01

**HU03 · RF02 · E1 · ST02 / PT02**  

- **Técnica e ambiente** — AVL inferior · Local.
- **Pré-condição e dados** — Admin • 0,01 m².
- **Ação** — Cadastrar com o mínimo, recarregar e conferir a linha.
- **Esperado** — Persistir um espaço de 0,01 m² e exibi-lo de novo.
- **Obtido** — Um novo espaço persistiu após recarregar. Área no banco local = 0.01.
- **Aprovado** · 4577 ms · [Script](../smart_plant/tests/02-espacos.spec.js#L23) · [Evidência](evidencias/registro.md#ct07)

<a id="ct08"></a>

### CT08 · Área 0.02

**HU03 · RF02 · E1 · ST02 / PT02**  

- **Técnica e ambiente** — AVL inferior + · Local.
- **Pré-condição e dados** — Admin • 0,02 m².
- **Ação** — Cadastrar um centésimo acima do mínimo e recarregar.
- **Esperado** — Persistir um espaço de 0,02 m² sem arredondamento.
- **Obtido** — Um novo espaço persistiu após recarregar. Área no banco local = 0.02.
- **Aprovado** · 5512 ms · [Script](../smart_plant/tests/02-espacos.spec.js#L23) · [Evidência](evidencias/registro.md#ct08)

<a id="ct09"></a>

### CT09 · Área 999999.98

**HU03 · RF02 · E1 · ST02 / PT02**  

- **Técnica e ambiente** — AVL superior − · Local.
- **Pré-condição e dados** — Admin • 999.999,98 m².
- **Ação** — Cadastrar um centésimo abaixo do máximo e recarregar.
- **Esperado** — Persistir um espaço de 999.999,98 m².
- **Obtido** — Um novo espaço persistiu após recarregar. Área no banco local = 999999.98.
- **Aprovado** · 8905 ms · [Script](../smart_plant/tests/02-espacos.spec.js#L23) · [Evidência](evidencias/registro.md#ct09)

<a id="ct10"></a>

### CT10 · Área 999999.99

**HU03 · RF02 · E1 · ST02 / PT02**  

- **Técnica e ambiente** — AVL superior · Local.
- **Pré-condição e dados** — Admin • 999.999,99 m².
- **Ação** — Cadastrar com o maior valor do esquema e recarregar.
- **Esperado** — Persistir um espaço de 999.999,99 m².
- **Obtido** — Um novo espaço persistiu após recarregar. Área no banco local = 999999.99.
- **Aprovado** · 5971 ms · [Script](../smart_plant/tests/02-espacos.spec.js#L23) · [Evidência](evidencias/registro.md#ct10)

<a id="ct11"></a>

### CT11 · Área 1000000

**HU03 · RF02 · E3 · ST02 / PT02**  

- **Técnica e ambiente** — AVL superior + · Local.
- **Pré-condição e dados** — Admin • 1.000.000,00 m².
- **Ação** — Tentar cadastrar um centésimo acima do máximo.
- **Esperado** — Impedir o envio no formulário, sem nova linha nem erro técnico.
- **Obtido** — Validação do navegador (rangeOverflow). 0 envios e 2 espaços.
- **Aprovado** · 5556 ms · [Script](../smart_plant/tests/02-espacos.spec.js#L23) · [Evidência](evidencias/registro.md#ct11)

<a id="ct12"></a>

### CT12 · Área 0.015

**HU03 · RF02 · E3 · ST02 / PT02**  

- **Técnica e ambiente** — CE inválida · Local.
- **Pré-condição e dados** — Admin • 0,015 m².
- **Ação** — Tentar cadastrar com três casas decimais.
- **Esperado** — Rejeitar a fração de centésimo antes da gravação.
- **Obtido** — Validação do navegador (stepMismatch). 0 envios e 2 espaços.
- **Aprovado** · 5000 ms · [Script](../smart_plant/tests/02-espacos.spec.js#L23) · [Evidência](evidencias/registro.md#ct12)

<a id="ct13"></a>

### CT13 · Área opcional em branco

**HU03 · RF02 · E1 · ST02 / PT02**  

- **Técnica e ambiente** — CE válida · Local.
- **Pré-condição e dados** — Admin • área vazia.
- **Ação** — Deixar a área opcional vazia, salvar e recarregar.
- **Esperado** — Registrar NULL e mostrar um travessão na tabela.
- **Obtido** — Um novo espaço persistiu após recarregar. Área no banco local = NULL.
- **Aprovado** · 5380 ms · [Script](../smart_plant/tests/02-espacos.spec.js#L23) · [Evidência](evidencias/registro.md#ct13)

<a id="ct14"></a>

### CT14 · Nome só com espaços

**HU03 · RF02 · E3 · ST02 / PT02**  

- **Técnica e ambiente** — CE inválida · Local.
- **Pré-condição e dados** — Admin • nome com três espaços e área de 10 m².
- **Ação** — Substituir o nome padrão por espaços e salvar.
- **Esperado** — Apontar o campo Nome e não criar nenhum espaço.
- **Obtido** — Após salvar, havia 2 espaços. Mensagem da tela “Preencha o campo Nome com um valor válido.”
- **Aprovado** · 3295 ms · [Script](../smart_plant/tests/02-espacos.spec.js#L49) · [Evidência](evidencias/registro.md#ct14)

<a id="ct15"></a>

### CT15 · Editar sem perder o histórico

**HU03 · RF02 · E2 · ST02 / PT02**  

- **Técnica e ambiente** — CE válida · Local.
- **Pré-condição e dados** — Admin • Horta Solar com duas atividades.
- **Ação** — Editar a localização para Pátio reformado, recarregar e comparar as atividades.
- **Esperado** — Persistir a localização sem alterar as duas atividades.
- **Obtido** — A nova localização permaneceu após recarregar. As duas atividades vinculadas permaneceram idênticas.
- **Aprovado** · 4399 ms · [Script](../smart_plant/tests/02-espacos.spec.js#L58) · [Evidência](evidencias/registro.md#ct15)

<a id="ct16"></a>

### CT16 · Voluntário em modo de consulta

**HU03 · RF02 · E3 · ST02 / PT02**  

- **Técnica e ambiente** — CE de acesso · Local.
- **Pré-condição e dados** — Voluntário local.
- **Ação** — Abrir Espaços verdes e examinar as ações disponíveis.
- **Esperado** — Mostrar o aviso de consulta e ocultar criação, edição e exclusão.
- **Obtido** — O voluntário recebeu aviso de consulta, sem botões de cadastro, edição ou exclusão.
- **Aprovado** · 3431 ms · [Script](../smart_plant/tests/02-espacos.spec.js#L74) · [Evidência](evidencias/registro.md#ct16)

<a id="ct17"></a>

### CT17 · Coordenador deve poder abrir o cadastro

**HU03 · RF02 · E4 · ST02 / PT02**  

- **Técnica e ambiente** — CE de acesso · Local.
- **Pré-condição e dados** — Coordenador local autorizado pela HU03.
- **Ação** — Abrir Espaços verdes e tentar iniciar um cadastro.
- **Esperado** — Exibir Novo registro e permitir abrir Cadastrar espaço verde.
- **Obtido** — A tela de espaços não exibiu Novo registro para o coordenador.
- **Reprovado** · 9655 ms · [Script](../smart_plant/tests/02-espacos.spec.js#L82) · [Evidência](evidencias/registro.md#ct17)

## ST03 · Consulta de atividades

<a id="ct18"></a>

### CT18 · Filtrar por espaço e prioridade

**HU05 · RF05 · F1 · ST03 / PT03**  

- **Técnica e ambiente** — CE combinada · Local.
- **Pré-condição e dados** — Voluntário • 4 atividades.
- **Ação** — Selecionar Horta Solar e buscar ALTA.
- **Esperado** — Restar somente Plantar couve, em 16/12/2026 às 09h, alta e pendente.
- **Obtido** — A seleção reduziu quatro atividades a duas. A busca ALTA deixou apenas Plantar couve, com data, prioridade e situação.
- **Aprovado** · 2994 ms · [Script](../smart_plant/tests/03-consulta.spec.js#L8) · [Evidência](evidencias/registro.md#ct18)

<a id="ct19"></a>

### CT19 · Busca sem correspondência e limpeza

**HU05 · RF05 · F2 · ST03 / PT03**  

- **Técnica e ambiente** — CE vazia · Local.
- **Pré-condição e dados** — Voluntário • inexistente-479.
- **Ação** — Buscar pelo termo e, em seguida, limpar a busca.
- **Esperado** — Exibir mensagem de lista vazia e repor quatro atividades ao limpar.
- **Obtido** — A mensagem de lista vazia apareceu com zero linhas. Limpar a busca restaurou as quatro atividades.
- **Aprovado** · 3536 ms · [Script](../smart_plant/tests/03-consulta.spec.js#L17) · [Evidência](evidencias/registro.md#ct19)

<a id="ct20"></a>

### CT20 · Consultar por data e situação

**HU05 · RF05 · F1 · ST03 / PT03**  

- **Técnica e ambiente** — CE válida · Local.
- **Pré-condição e dados** — Voluntário • 18/12/2026 e Cancelada.
- **Ação** — Buscar a data e substituir o termo pela situação.
- **Esperado** — Mostrar apenas Podar lavanda e depois apenas Reunir equipe.
- **Obtido** — A data retornou apenas Podar lavanda. Ao trocar o termo por Cancelada, restou Reunir equipe.
- **Aprovado** · 2651 ms · [Script](../smart_plant/tests/03-consulta.spec.js#L27) · [Evidência](evidencias/registro.md#ct20)

<a id="ct30"></a>

### CT30 · Busca vazia com dados do Supabase

**HU05 · RF05 · F2 · ST03 / PT03**  

- **Técnica e ambiente** — CE vazia · Supabase.
- **Pré-condição e dados** — Voluntário real • lista não vazia.
- **Ação** — Buscar zz-sem-resultado-e2e-42791 e limpar a busca.
- **Esperado** — Exibir zero resultados com aviso e restaurar o total inicial.
- **Obtido** — A lista passou de 21 linhas a zero e exibiu a mensagem de busca vazia. Limpar a pesquisa restaurou a quantidade inicial.
- **Aprovado** · 1042 ms · [Script](../smart_plant/tests/supabase.real.js#L115) · [Evidência](evidencias/registro.md#ct30)

<a id="ct33"></a>

### CT33 · Buscar couve

**HU05 · RF05 · F1 · ST03 / PT03**  

- **Técnica e ambiente** — CE válida · Local.
- **Pré-condição e dados** — Voluntário local • quatro atividades.
- **Ação** — Entrar, abrir Atividades, conferir as quatro linhas e digitar couve na busca.
- **Esperado** — Restar exatamente uma linha com o título Plantar couve.
- **Obtido** — A busca por couve reduziu as quatro atividades a uma linha com Plantar couve.
- **Aprovado** · 5463 ms · [Script](../smart_plant/tests/ao-vivo.spec.js#L3) · [Evidência](evidencias/registro.md#ct33)

## ST04 · Aceite de atividades

<a id="ct21"></a>

### CT21 · Aceitar uma pendência

**HU06 · RF07 · T1 · ST04 / PT04**  

- **Técnica e ambiente** — Transição válida · Local.
- **Pré-condição e dados** — Voluntário • Plantar couve pendente.
- **Ação** — Aceitar, recarregar e comparar as quatro situações.
- **Esperado** — Apenas a tarefa escolhida passa a Aceita e perde o comando Aceitar.
- **Obtido** — Somente Plantar couve mudou de Pendente para Aceita. A nova situação persistiu e a opção Aceitar desapareceu.
- **Aprovado** · 3967 ms · [Script](../smart_plant/tests/04-aceite.spec.js#L4) · [Evidência](evidencias/registro.md#ct21)

<a id="ct22"></a>

### CT22 · Impedir aceite de atividade concluída

**HU06 · RF07 · T2 · ST04 / PT04**  

- **Técnica e ambiente** — CE terminal · Local.
- **Pré-condição e dados** — Voluntário • Limpar canteiro concluída.
- **Ação** — Inspecionar a linha concluída e os comandos de mudança.
- **Esperado** — Não oferecer novo aceite ou conclusão e não enviar alteração.
- **Obtido** — A linha Limpar canteiro permaneceu em Concluída, sem ações para mudar a situação e sem solicitações de escrita.
- **Aprovado** · 1940 ms · [Script](../smart_plant/tests/04-aceite.spec.js#L18) · [Evidência](evidencias/registro.md#ct22)

<a id="ct23"></a>

### CT23 · Impedir aceite de atividade cancelada

**HU06 · RF07 · T2 · ST04 / PT04**  

- **Técnica e ambiente** — CE terminal · Local.
- **Pré-condição e dados** — Voluntário • Reunir equipe cancelada.
- **Ação** — Inspecionar a linha cancelada e os comandos de mudança.
- **Esperado** — Não oferecer aceite ou conclusão e não enviar alteração.
- **Obtido** — A linha Reunir equipe permaneceu em Cancelada, sem ações para mudar a situação e sem solicitações de escrita.
- **Aprovado** · 2475 ms · [Script](../smart_plant/tests/04-aceite.spec.js#L18) · [Evidência](evidencias/registro.md#ct23)

<a id="ct24"></a>

### CT24 · Alteração concorrente não deve ser sobrescrita

**HU06 · RF07 · T3 · ST04 / PT04**  

- **Técnica e ambiente** — Concorrência · Local.
- **Pré-condição e dados** — Voluntário • Plantar couve aberta como pendente.
- **Ação** — Cancelar no banco local após abrir a tela. Tentar aceitar a versão anterior.
- **Esperado** — Advertir sobre o conflito e preservar o cancelamento.
- **Obtido** — O aplicativo avisou sobre conflito e recarregou a situação Cancelada. O aceite não sobrescreveu o cancelamento.
- **Aprovado** · 2387 ms · [Script](../smart_plant/tests/04-aceite.spec.js#L26) · [Evidência](evidencias/registro.md#ct24)

<a id="ct31"></a>

### CT31 · Ações conforme a situação real da atividade

**HU06 · RF07 · T1,T2 · ST04 / PT04**  

- **Técnica e ambiente** — CE por situação · Supabase.
- **Pré-condição e dados** — Voluntário real • pendentes e encerradas.
- **Ação** — Comparar ações de cada classe de atividade sem acioná-las.
- **Esperado** — Exibir Aceitar em cada pendente e nenhum comando nas encerradas.
- **Obtido** — 11 encerradas sem ação. As 7 pendentes exibiram Aceitar, sem clicar.
- **Aprovado** · 1406 ms · [Script](../smart_plant/tests/supabase.real.js#L128) · [Evidência](evidencias/registro.md#ct31)

## ST05 · Conclusão de regas

<a id="ct25"></a>

### CT25 · Concluir uma rega pendente sem afetar as outras

**HU07 · RF06 / RN03 · R1 · ST05 / PT05**  

- **Técnica e ambiente** — Transição válida · Local.
- **Pré-condição e dados** — Bolsista • pendente de 16/12/2026.
- **Ação** — Concluir a rega, recarregar e comparar rotina e quatro ocorrências.
- **Esperado** — Somente a situação da rega escolhida muda. Não oferecer nova conclusão.
- **Obtido** — Apenas a situação de 16/12/2026 mudou para Concluída. A rotina e as outras três ocorrências foram preservadas após recarregar.
- **Aprovado** · 4491 ms · [Script](../smart_plant/tests/05-regas.spec.js#L6) · [Evidência](evidencias/registro.md#ct25)

<a id="ct26"></a>

### CT26 · Concluir uma rega atrasada sem afetar as outras

**HU07 · RF06 / RN03 · R1 · ST05 / PT05**  

- **Técnica e ambiente** — Transição válida · Local.
- **Pré-condição e dados** — Bolsista • atrasada de 14/12/2026.
- **Ação** — Concluir a rega atrasada, recarregar e comparar registros.
- **Esperado** — Preservar a rotina e as outras três regas. A escolhida fica concluída.
- **Obtido** — Apenas a situação de 14/12/2026 mudou para Concluída. A rotina e as outras três ocorrências foram preservadas após recarregar.
- **Aprovado** · 5286 ms · [Script](../smart_plant/tests/05-regas.spec.js#L6) · [Evidência](evidencias/registro.md#ct26)

<a id="ct27"></a>

### CT27 · Voluntário não pode concluir regas

**HU07 · RF06 / RN03 · R2 · ST05 / PT05**  

- **Técnica e ambiente** — CE de acesso · Local.
- **Pré-condição e dados** — Voluntário • quatro regas locais.
- **Ação** — Abrir Ocorrências e procurar comandos de atualização.
- **Esperado** — Exibir as quatro linhas sem comandos de alteração.
- **Obtido** — As quatro regas estavam visíveis ao voluntário, sem comandos de alteração.
- **Aprovado** · 2954 ms · [Script](../smart_plant/tests/05-regas.spec.js#L26) · [Evidência](evidencias/registro.md#ct27)

<a id="ct28"></a>

### CT28 · Não concluir uma ocorrência cancelada

**HU07 · RF06 / RN03 · R2 · ST05 / PT05**  

- **Técnica e ambiente** — CE terminal · Local.
- **Pré-condição e dados** — Bolsista • cancelada de 23/12/2026.
- **Ação** — Comparar as ações da rega cancelada e da pendente do dia 21.
- **Esperado** — Permitir conclusão apenas na pendente dentre essas duas.
- **Obtido** — A ocorrência cancelada ficou sem a ação Concluir. A ocorrência pendente de controle exibiu a ação.
- **Aprovado** · 2016 ms · [Script](../smart_plant/tests/05-regas.spec.js#L34) · [Evidência](evidencias/registro.md#ct28)

<a id="ct29"></a>

### CT29 · Exigir descrição e data efetiva antes da conclusão

**HU07 · RF06 / RN03 · R3 · ST05 / PT05**  

- **Técnica e ambiente** — CE inválida · Local.
- **Pré-condição e dados** — Bolsista • rega pendente de 16/12/2026.
- **Ação** — Clicar em Concluir sem fornecer descrição nem data efetiva.
- **Esperado** — Manter a ocorrência pendente e pedir os dois campos obrigatórios.
- **Obtido** — Com um clique e sem informar descrição ou data efetiva, a situação no banco local ficou Concluída.
- **Reprovado** · 1579 ms · [Script](../smart_plant/tests/05-regas.spec.js#L43) · [Evidência](evidencias/registro.md#ct29)

<a id="ct32"></a>

### CT32 · Regas reais disponíveis somente para consulta

**HU07 · RF06 / RN03 · R2 · ST05 / PT05**  

- **Técnica e ambiente** — CE de acesso · Supabase.
- **Pré-condição e dados** — Voluntário real • lista de regas não vazia.
- **Ação** — Abrir Ocorrências de rega e verificar botões da tabela e de inclusão.
- **Esperado** — Listar ocorrências sem ações de escrita.
- **Obtido** — 22 ocorrências exibidas sem controles de escrita para o voluntário.
- **Aprovado** · 1138 ms · [Script](../smart_plant/tests/supabase.real.js#L140) · [Evidência](evidencias/registro.md#ct32)
