# Plano, critérios e procedimentos de teste

**SmartPlant • IFRJ Campus Niterói • Engenharia de Software • 15/12/2026**

A equipe selecionou cinco fluxos com alto impacto sobre a integridade do cadastro, o acesso e o histórico de cuidados. A seleção cobre acesso, dados numéricos, filtros, mudanças de situação e permissões. Os códigos de critério abaixo foram atribuídos neste plano para permitir rastreabilidade. As fontes são as [histórias](../docs/Histórias%20de%20Usuário), a [matriz original](../docs/Rastreabilidade) e o [esquema relacional](../database/Script%20de%20Implementacao.sql).

## Objeto e ambiente

- SmartPlant 1.0.0, base [b5ced29](https://github.com/n1kk4b0y/SmartPlant/commit/b5ced296ea85e0a15f511fd35e6e2ffddf033de8). A execução final usou a [versão 9ce8439](https://github.com/n1kk4b0y/SmartPlant/commit/9ce84390308959b19f41adfef1f899ca68b8c2fd) com o formulário corrigido e o CT33 de demonstração.
- Responsável pela atividade e revisão dos resultados — equipe SmartPlant. Execução automatizada em Linux, Node.js 24.24.0, Playwright Test 1.66.0, Chromium 158.0.8127.0, idioma pt-BR, horário de Brasília. O navegador da execução foi indicado por PW_CHROMIUM. Em instalações padrão o Playwright usa seu Chromium compatível.
- O Playwright compila o React com Vite, inicia o preview em 127.0.0.1:4185 e manipula os elementos visíveis. Os testes exercitam a versão local do app. Uma implantação na Vercel ou no ChatGPT Sites não foi objeto desta rodada.
- **Integração real** — CT01 e CT30–32 entram com o perfil Voluntário autorizado. A rede só permite autenticação, encerramento da sessão local, a função de consulta de perfil e GET nas seis tabelas. O processo Node encaminha as requisições ao Supabase real, sem respostas simuladas. As evidências públicas contêm observações e contagens. Os recortes de tela ficam no pacote privado. Nenhuma gravação em tabelas de negócio é permitida neste grupo.
- **Ambiente controlado** — 29 casos exercitam React, SDK Supabase, adaptador local de Auth, perfil e REST e PostgreSQL 19 em memória com PGlite 0.6.3. O adaptador reproduz somente as operações necessárias e usa o DDL do projeto. Não valida RLS, gatilhos em produção nem o serviço de autenticação real. A interface conserva textos como “Base principal” e “Salvo no Supabase” nas imagens fictícias. As escritas dessas telas ficam no banco local.
- O teste é aprovado se todas as verificações passarem. Uma divergência funcional reprova o caso. Uma indisponibilidade externa deve ser investigada separadamente. A saída com código 1 da suíte completa é intencional enquanto houver divergências. Não há testes pulados, repetições automáticas ou falhas marcadas como sucesso.

## Histórias e critérios verificáveis

| Suíte, história e requisito | Critérios selecionados |
|---|---|
| ST01 • HU01 • RF01 | A1 — entrar com conta autorizada. A2 — bloquear credencial inválida ou perfil não autorizado. A3 — manter a sessão ao recarregar e encerrá-la ao sair. |
| ST02 • HU03 • RF02 | E1 — salvar espaço válido. E2 — atualizar sem perder o histórico. E3 — bloquear entradas inválidas e usuários sem permissão. E4 — disponibilizar o cadastro ao coordenador conforme a história. |
| ST03 • HU05 • RF05 | F1 — restringir resultados por espaço e termo, incluindo data, prioridade e situação. F2 — explicar a ausência de resultados e restaurar a lista ao limpar. |
| ST04 • HU06 • RF07 | T1 — permitir aceite de uma atividade pendente. T2 — bloquear o aceite de uma atividade encerrada. T3 — preservar uma alteração concorrente. |
| ST05 • HU07 • RF06 • RN03 | R1 — concluir apenas uma ocorrência, mantendo independência da rotina. R2 — limitar a conclusão por situação e perfil. R3 — pedir descrição e data efetiva antes de confirmar. |

A3, T3 e as validações prévias de formulário são critérios derivados do comportamento do produto, das regras de integridade e do esquema. A história HU03 pede acesso do coordenador, enquanto a matriz de permissões implementada o restringe. O CT17 compara o produto com a redação da história. As evidências de CT25 e CT26 tratam apenas da independência das regas. CT29 testa separadamente a exigência de dados de conclusão.

## Derivação dos casos

- **CE, classes de equivalência**. Foram escolhidos representantes com comportamentos distintos, como credencial válida ou inválida, perfil habilitado ou sem acesso, busca com ou sem retorno, área omitida ou com precisão excessiva e estados terminal e não terminal.
- **AVL, análise de valores-limite**. A área é opcional, positiva e definida como NUMERIC(8,2). Se preenchida, tem seis dígitos inteiros e dois decimais. Com passo de 0,01 m², os vizinhos do mínimo são 0,00, 0,01 e 0,02. Os do máximo são 999.999,98, 999.999,99 e 1.000.000,00. O CT12 trata 0,015 como precisão incompatível com o passo do formulário. A rejeição pelo navegador precede qualquer arredondamento do banco.
- **Transição de estados e concorrência**. Os casos comparam situações antes e depois da ação. O CT24 altera diretamente uma única linha local para reproduzir a intervenção de outro participante entre leitura e aceite.

## Procedimentos

Em todos os casos locais, preparar uma sessão limpa, reiniciar as seis tabelas em memória e carregar [cenario.sql](../smart_plant/tests/cenario.sql). Cada caso tem contexto de navegador próprio. Salvar a evidência ao finalizar e descartar o contexto. O banco é recriado por processo e reiniciado entre casos. Os perfis simulados usam endereços reservados no domínio example.test. A referência aos perfis na matriz indica a pré-condição de cada caso.

| ID | Preparação, ação e conferência |
|---|---|
| PT01 | Começar deslogado. Preencher e-mail e senha, tentar entrar e conferir painel, mensagem ou bloqueio de formato. Nos casos válidos, recarregar e sair. Em CT01 conferir também o perfil, as seis leituras e o acesso de consulta. |
| PT02 | Abrir Espaços verdes. Como administrador, usar Novo registro, nome Horta Nova, categoria horta, Pátio C, Rúcula e coordenadora Ana Exemplo. Variar somente os dados indicados na matriz. Salvar e validar por releitura, consulta SQL ou ausência de envio. Para a edição, comparar as atividades antes e depois. Nos testes de perfil, inspecionar as ações antes de preencher qualquer campo. |
| PT03 | Abrir Atividades com quatro itens locais ou com a lista real disponível. Aplicar os filtros indicados, validar a quantidade e o conteúdo e, nos cenários vazios, retirar a busca e comparar com o total inicial. |
| PT04 | Abrir Atividades. Localizar a linha por título ou situação, verificar a ação ou acionar Aceitar em dados locais. Conferir a nova situação após atualizar e as demais linhas. No teste real, somente inspecionar os controles. |
| PT05 | Abrir Ocorrências de rega com o perfil da matriz. Comparar as ações por data. Nos testes de alteração locais, concluir e validar a rotina e suas ocorrências por consulta SQL ou conferir o bloqueio exigido. No controle remoto, apenas consultar. |

O caso CT33 segue PT03 e pesquisa por “couve” entre quatro atividades. Os seis casos unitários [UT01 a UT06](../smart_plant/unit/validacao.test.mjs) verificam diretamente a função de validação de campos obrigatórios, sem navegador.

A sessão real de CT01 é encerrada no próprio fluxo. CT30–32 compartilham uma segunda sessão em memória com navegação reiniciada antes de cada consulta e logout ao fim. Não se requer limpeza de registros remotos.

## Limites da cobertura

Os testes verificam os critérios selecionados. A lista disponível é a tela geral de Atividades. Não há comprovação de atribuição individual em “Minhas Tarefas”, autoria e instante do aceite, anexos, cadastro de nova conta, políticas de escrita remota ou outros navegadores. A ocultação de um botão por perfil não prova que a API bloqueia a mesma operação. A presença de RLS foi confirmada no catálogo das seis tabelas e não substitui um teste das políticas de escrita.

## Referências

[Guia de testes do Playwright](https://playwright.dev/docs/writing-tests) · [Asserções](https://playwright.dev/docs/test-assertions) · [Interceptação de rede](https://playwright.dev/docs/mock) · [Relatórios](https://playwright.dev/docs/test-reporters). Também foi utilizado o Guia Didático de Planejamento e Execução de Testes do professor Helvio J. Junior fornecido para a atividade.
