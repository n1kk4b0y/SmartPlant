# SmartPlant • Testes com Playwright

O Playwright abre um navegador, preenche formulários, clica e verifica os resultados. Para o fluxo local, não é necessário ter uma senha real. A suíte inicializa a aplicação e o PostgreSQL descartável automaticamente.

[Plano](PLANO.md) · [Casos](CASOS.md) · [Relatório](RELATORIO.md) · [Matriz](MATRIZ.md) · [CSV](MATRIZ.csv) · [Página da Wiki](Testes.md)

## Repetir a execução local

Use Node.js 24 com npm. O ZIP já inclui as validações em `smart_plant/src.jsx`. Quem usar o branch de artefatos do GitHub deve primeiro aplicar o patch na raiz do repositório com `git apply tests/validacoes.patch`. O patch ficou separado para que a equipe faça o commit da mudança do aplicativo.

No Windows, no ZIP extraído, o arquivo `Executar-Testes.cmd` instala dependências, prepara o navegador, executa os casos locais e oferece o relatório. Também é possível executar a partir da raiz em um terminal.

```sh
cd smart_plant
npm ci
npx playwright install chromium
npm test
npm run relatorio
```

O comando completo executa 28 casos locais e deve indicar CT17 e CT29 como reprovados na versão documentada. O código de saída 1 em presença de falhas é o comportamento do Playwright. Execute a última linha mesmo quando houver falhas. Os novos relatórios ficam em `smart_plant/resultados`. Os arquivos históricos em `tests/evidencias` são preservados.

| Objetivo | Comando dentro de smart_plant |
|---|---|
| Acompanhar o cadastro no navegador | `npm test -- -g CT07 --headed` |
| Mostrar a concorrência simulada | `npm test -- -g CT24 --headed` |
| Repetir as divergências | `npm test -- --grep @requisito` |
| Executar somente os demais 26 casos locais | `npm run test:regressao` |
| Inspecionar os passos | `npm run test:ui` |
| Executar os quatro casos reais | `npm run test:real` |

O filtro de regressão serve para desenvolvimento. Para a avaliação, mostrar o conjunto completo e explicar as duas falhas. A saída HTML nativa contém rastros de falhas locais. O relatório complementar em JSON é criado por `tests/resumo.js`.

## Integração real opcional para repetir a avaliação

Os quatro casos reais já foram executados. Para repeti-los, a equipe precisa de uma conta de teste autorizada como Voluntário e de dados que incluam atividades pendentes, encerradas e ocorrências de rega. O script aceita apenas consultas e as operações de sessão e perfil. Não usar chave administrativa. Executar em PowerShell dentro de `smart_plant`.

```powershell
$credencial = Get-Credential -Message "Informe o e-mail e a senha da conta de teste voluntária"
try {
  $env:SMARTPLANT_EMAIL = $credencial.UserName
  $env:SMARTPLANT_PASSWORD = $credencial.GetNetworkCredential().Password
  npm run test:real
} finally {
  Remove-Item Env:SMARTPLANT_EMAIL, Env:SMARTPLANT_PASSWORD -ErrorAction SilentlyContinue
  Remove-Variable credencial -ErrorAction SilentlyContinue
}
```

A saída é gravada em `resultados/supabase/resumo.json`. Não ativar trace, vídeo ou depuração de rede com conta real. A execução não precisa de alterações em RLS. Iniciar o site manualmente com `npm run dev` usa a base principal, portanto faça demonstrações de escrita pelos testes locais.

## Demonstração em sala

1. Mostrar HU03, o intervalo de área e a linha CT07 na matriz. Rodar CT07 em modo visível e acompanhar o cadastro e a releitura.
2. Mostrar o que mudou de CT11 e CT14 na primeira rodada para a final.
3. Abrir CT24 para explicar como o teste preserva o cancelamento feito por outra pessoa.
4. Encerrar com CT17 e CT29, a diferença entre regras previstas e comportamento observado, e a separação entre integração real e gravações locais.
