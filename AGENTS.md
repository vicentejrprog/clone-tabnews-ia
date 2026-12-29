# AGENTS.md

## Projeto

Implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), utilizando agentes de IA.

- Repositório: https://github.com/vicentejrprog/clone-tabnews-ia
- Site publicado: https://clone-tabnews-ia-sooty-delta.vercel.app

## Stack

- Next.js com App Router e React
- JavaScript
- CSS puro, com estilos globais em `app/globals.css`
- PostgreSQL 19 em Docker (`compose.yaml`), acessado com `pg`
- npm (manter o `package-lock.json` versionado)

As versões das dependências estão em `package.json`.

## Comandos

```bash
npm install      # instala as dependências
docker compose up -d # sobe o Postgres local (credenciais em .env.development)
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
npm run start    # serve o build de produção
npm test         # faz o build e testa páginas e rotas (exige o banco no ar)
npm run lint     # analisa o código com o ESLint
npm run lint:fix # aplica as correções automáticas do ESLint
npm run format   # formata os arquivos com o Prettier
npm run format:check # confere a formatação sem alterar
```

## Testes

- Toda rota precisa de um teste E2E em `tests/`, que acessa o servidor e o
  banco de verdade, sem mocks.

## Convenções

- O hook de pre-commit (Husky + lint-staged) roda o ESLint e o Prettier nos arquivos preparados para o commit. Não pular com `--no-verify`.
- Escolher a solução mais simples, com o mínimo de código necessário.
- Seguir as convenções atuais do Next.js. Antes de usar uma API, consultar a documentação da versão instalada em `node_modules/next/dist/docs/`.
- Textos da interface, mensagens de commit e documentação em português.
- Antes de concluir uma alteração no código, verificar se `npm test`, `npm run lint` e `npm run format:check` passam.
