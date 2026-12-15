# SmartPlant — Gestão de hortas
Aplicação web em React e Vite com Supabase Auth e PostgreSQL. Versão publicada em https://smartplant-ifrj.vercel.app.

## Execução local
Instale o Node.js 24 com npm. Na pasta SmartPlant (onde está package.json), execute:

```sh
npm ci
npm run dev
```

Abra a URL indicada pelo Vite e entre com uma conta autorizada. Para gerar e visualizar a versão de produção, execute `npm run build` e depois `npm run preview`.

## Banco de dados
O arquivo supabase.mjs inclui a URL e a chave publicável do projeto já configurado. As alterações feitas localmente também afetam a base principal. Não insira chaves secretas no frontend.
O painel usa usuarios, espacos_verdes, participacoes_espaco, atividades_pontuais, rotinas_rega e ocorrencias_rega. Os perfis são consultados pela função smartplant_profile e as políticas RLS controlam as permissões. O cadastro de uma pessoa não cria automaticamente um login.
Este pacote contém o código do site. O banco, as funções, as contas e as políticas permanecem hospedados no Supabase. Não há cópia dos registros nem senhas no ZIP.
