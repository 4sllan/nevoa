# Proposal

## Why

Este repositório nasceu como cópia do site do Prosa, mas precisa virar o site
público do Nevoa (`4sllan.github.io/nevoa`): a marca, o conteúdo e os artefatos
de download ainda apontam para o Prosa, e o site ainda não oferece o fluxo de
autenticação que o aplicativo vai consumir. A autenticação usa o mesmo projeto Firebase do nevoa-app
(`nevoa-f40e4`), e as telas de entrada
precisam seguir o layout já aprovado do nevoa-app.

## What Changes

- **Rebranding do site**: substituir nome, logotipo, SEO, links e textos do
  Prosa por Nevoa em `app.config.ts`, `nuxt.config.ts` (baseUrl
  `4sllan.github.io/nevoa`), `package.json`, `public/` (novo logotipo e
  favicon), conteúdo e i18n.
- **Página inicial do Nevoa**: reescrever hero, features e cards com informações
  do Nevoa (plataforma de desenvolvimento e teste de APIs) e gerar nova arte de
  hero sobre o Nevoa, substituindo a arte de chat do Prosa.
- **Downloads do Nevoa**: apontar a API de releases e os links para
  `github.com/4sllan/nevoa` (repositório público onde os artefatos do app
  Electron privado `4sllan/nevoa-app` são publicados).
- **Telas de autenticação do site**: criar inscrição (cadastro) e
  recuperação/redefinição de senha usando Firebase Auth, seguindo o layout do
  login do nevoa-app (tema escuro violeta, tokens `--nv-*`, card central):
  título, subtítulo, campos com borda fina, revelar senha, botão primário em
  gradiente, separador e provedores OAuth (Google, Microsoft, GitHub).
  O login NÃO entra no site — permanece no nevoa-app.
- **Header do site**: adicionar link Inscrever-se apontando para a nova tela
  de cadastro, espelhando o destino `4sllan.github.io/nevoa` que o header
  deslogado do app já usa.
- **Remover o change de referência** `openspec/changes/redesign-login` (cópia
  do nevoa-app usada apenas como exemplo de layout) quando o design desta
  change estiver aprovado, para não confundir o histórico.

## Capabilities

### New Capabilities

- `site-branding`: identidade visual e conteúdo público do site do Nevoa —
  nome, logotipo, mensagens localizadas, hero e seções da página inicial,
  metadados de SEO e links de marca.
- `app-downloads`: obtenção dos artefatos de download do aplicativo a partir
  das releases públicas de `github.com/4sllan/nevoa`, com detecção de
  plataforma e fallbacks.
- `site-auth`: páginas de autenticação do site (inscrição e
  recuperação/redefinição de senha) com Firebase Auth, apresentação conforme
  o Design System do Nevoa e configuração de variáveis/redirects necessária.
  O login continua exclusivo do nevoa-app.

### Modified Capabilities

Nenhuma. O projeto ainda não possui capabilities versionadas em
`openspec/specs/`.

## Impact

- **Código afetado**: `app.config.ts`, `nuxt.config.ts`, `package.json`,
  `app/components/AppLogo.vue`, `AppHeader.vue`, componentes
  `app/components/content/*` (hero, features, cards, downloads), conteúdo em
  `content/**`, locales em `i18n/locales/{pt,en,es}.json`, assets em `public/`.
- **Novos módulos**: páginas/composables de autenticação (inscrição,
  recuperar e redefinir senha, callback/confirmação), cliente Firebase via SDK `firebase`
  (nova dependência), com a configuração pública do projeto `nevoa-f40e4`.
- **Configuração**: nenhum segredo no site estático — a configuração do
  Firebase é pública por desenho e fica no código do cliente; o console do
  Firebase precisa do domínio `4sllan.github.io` autorizado e das action
  URLs/templates de e-mail apontando para as rotas do site.
- **Fora de escopo**: tela de login no site (fica no nevoa-app), backend
  próprio, painel de conta autenticado, checkout ou páginas extras, e
  alterações nas specs do nevoa-app.
- **Observação**: o site é estático (GitHub Pages); todo o fluxo de auth roda
  no cliente com a configuração pública do Firebase, sem segredo embutido.
