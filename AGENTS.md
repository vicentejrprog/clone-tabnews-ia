# AGENTS.md

## Projeto

Implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), utilizando agentes de IA.

- Repositório: https://github.com/vicentejrprog/clone-tabnews-ia
- Site publicado: https://clone-tabnews-ia-sooty-delta.vercel.app

## Stack

- Next.js com App Router e React
- JavaScript
- CSS puro, com estilos globais em `app/globals.css`
- npm (manter o `package-lock.json` versionado)

As versões das dependências estão em `package.json`.

## Comandos

```bash
npm install      # instala as dependências
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
npm run start    # serve o build de produção
npm test         # faz o build e testa as páginas no servidor de produção
npm run lint     # analisa o código com o ESLint
npm run lint:fix # aplica as correções automáticas do ESLint
npm run format   # formata os arquivos com o Prettier
npm run format:check # confere a formatação sem alterar
```

## Convenções

- O hook de pre-commit (Husky + lint-staged) roda o ESLint e o Prettier nos arquivos preparados para o commit. Não pular com `--no-verify`.
- Escolher a solução mais simples, com o mínimo de código necessário.
- Seguir as convenções atuais do Next.js. Antes de usar uma API, consultar a documentação da versão instalada em `node_modules/next/dist/docs/`.
- Textos da interface, mensagens de commit e documentação em português.
- Antes de concluir uma alteração no código, verificar se `npm test`, `npm run lint` e `npm run format:check` passam.
