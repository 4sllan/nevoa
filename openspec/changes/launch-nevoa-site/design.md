# Design

## Context

O site e uma copia do projeto Prosa (Nuxt 4 + `@nuxt/content` + `@nuxt/ui` +
`@nuxtjs/i18n`, estatico para GitHub Pages em `4sllan.github.io/nevoa`). Os
downloads resolvem artefatos via API do GitHub apontando para `4sllan/Prosa`.
O nevoa-app (repo privado, Electron) possui Design System proprio (`--nv-*`,
escuro/violeta, variante clara, Roboto) e login aprovado em
`app/components/Login.vue`, copiado como referencia para
`openspec/changes/redesign-login` deste repo — a ser removido apos o design
ficar pronto. Auth do site sera Supabase com chave publishable apenas; o app
ainda usa Firebase e migra depois.

## Goals / Non-Goals

**Goals:**

- Rebranding completo do site para Nevoa com minimo de codigo novo: ajustar
  configuracao, conteudo e assets em vez de reescrever componentes.
- Telas de autenticacao do site (inscricao e recuperacao/redefinicao)
  reutilizando a anatomia e os tokens do login do nevoa-app, sem acoplar
  este repo ao codigo do app. Login nao existe no site.
- Auth 100% client-side compativel com hospedagem estatica no GitHub Pages.
- Centralizar a origem dos downloads em `4sllan/nevoa`.

**Non-Goals:**

- Portar o Design System inteiro para o site: apenas os tokens/padroes
  necessarios as telas de auth; o restante do site mantem `@nuxt/ui`.
- Area logada, perfil, login ou console no site: pos-cadastro mostra estado
  confirmado e orienta a abrir o app; login e sessao navegavel ficam no
  nevoa-app.
- Migracao do nevoa-app para Supabase (outro repo, etapa posterior).
- Testes automatizados novos e pipelines de release.

## Decisions

### Cliente Supabase via `@supabase/supabase-js` + `runtimeConfig.public`

Criar `useSupabase()` composable inicializando `createClient` com
`runtimeConfig.public.supabaseUrl` / `supabasePublishableKey`, mapeados de
`NUXT_PUBLIC_SUPABASE_URL`/`NUXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` no
`nuxt.config.ts` (com fallback lendo `SUPABASE_URL`/`SUPABASE_PUBLISHABLE_KEY`
do `.env` em dev). Alternativa considerada: `@nuxtjs/supabase` — modulo faz
mais do que o necessario (middleware, cookies SSR) e pressupoe servidor;
o site e estatico, entao o cliente oficial direto e suficiente e mais leve.

### Rotas + callback

O site nao tem login (permanece no nevoa-app); as rotas de auth sao:

- `/inscricao` (cadastro com e-mail/senha e provedores OAuth).
- `/recuperar-senha` (solicitar e-mail de redefinicao).
- `/redefinir-senha` (definir nova senha, acessada pelo link do e-mail com
  sessao de recovery).
- `/auth/callback`: ponto unico de retorno de OAuth e de e-mails; detecta o
  tipo de fluxo (signup confirm, recovery, oauth) e encaminha para a tela
  certa. Redirect URLs do Supabase cobrem essas rotas por locale quando
  aplicavel (`/auth/callback`, `/en/auth/callback`, `/es/auth/callback`,
  `/redefinir-senha`).

### Tokens `--nv-*` escopados nas telas de auth

Copiar do Design System do nevoa-app apenas o subconjunto usado pelo card de
login (paleta, tipografia Roboto, espacamentos, raios, foco, gradientes) em um
arquivo CSS proprio das telas de auth, escopado por uma classe/contanier —
sem depender do codigo do outro repo e sem recolorir o resto do site.
Anatomia do `Login.vue` do nevoa-app replicada como componente compartilhado
`AuthCard.vue` parametrizado por modo (cadastro/recovery/redefinicao),
reaproveitando campos, olho, separador e provedores.

A referencia visual de inputs e botoes fornecida pelo usuario esta em
[design/nevoa-app-login-reference.png](design/nevoa-app-login-reference.png):
labels uppercase 12px, inputs com borda fina de 1px, link violeta de
recuperacao, botao primario em gradiente violeta e botoes de provedor com
borda sutil.

### Provedores OAuth na inscricao

Manter Google, Microsoft e GitHub com os mesmos icones/ordem do nevoa-app na
tela de inscricao, chamando `signInWithOAuth` do Supabase. Microsoft mapeia
para o provedor `azure` do Supabase. Configuracao de cada provedor fica como
tarefa de dashboard, nao de codigo.

### Rebranding por configuracao, nao por refactor

`siteName`, logo (`/logotipo-nevoa.png` + favicon), links do GitHub,
`baseUrl` do i18n e textos localizados mudam em `app.config.ts`,
`nuxt.config.ts`, `package.json`, `public/` e `i18n/locales/*`. Componentes
de download ganham a origem `4sllan/nevoa` (uma constante por componente ou
um composable `useNevoaRelease()` compartilhado — preferido para evitar URL
duplicada em `DownloadButton`, `DownloadLinks` e conteudo).

### Arte do hero

Gerar imagem de preview do app Nevoa (janela estilo IDE/API client, dark
violeta) para substituir o mock de chat do Prosa; seguir o fluxo do projeto
nevoa-app: imagem em `openspec/changes/launch-nevoa-site/design/` para
aprovacao antes de virar asset em `public/` ou arte CSS da landing. Enquanto
a imagem final nao e gerada/aprovada, o hero usa arte CSS equivalente.

## Risks / Trade-offs

- Redirect URLs do Supabase esquecidas → e-mails de confirmacao/recovery e
  OAuth quebram. → Mitigar com checklist de dashboard no `tasks.md` e
  documentacao no README/design.
- Segredo colado em `.env.example` (ja ocorreu) → secret precisa ser
  rotacionada e nunca versionada. → `.env.example` mantem apenas as duas
  variaveis publicas vazias.
- Divergencia entre layout do site e do app conforme o app evolui → aceito:
  o site replica o estado aprovado atual; evolucoes futuras seguem novas
  changes.
- GitHub Pages serve somente estatico: links de e-mail com hash/token chegam
  numa rota que nao existe no arquivo gerado → mitigar com `fallback` de SPA
  (404.html igual ao index) ou garantir que as rotas de auth sejam
  prerendered; decisao final na tarefa de roteamento.
- Truncamento de i18n: textos pt/en/es precisam ser criados para todas as
  telas novas — risco de esquecer keys; `spec:check` + revisao manual.

## Migration Plan

1. Rebranding + downloads (independente de auth; pode subir primeiro).
2. Dependencia `@supabase/supabase-js`, composable, rotas e traducoes.
3. Configurar dashboard Supabase (Site URL, Redirect URLs, provedores).
4. Gerar/aprovar imagem do hero e logotipo; trocar assets.
5. Remover `openspec/changes/redesign-login` ao final (referencia ja
   absorvida por `design/` desta change).

Rollback: cada etapa e isolada por commits; a remocao do change de referencia
e o ultimo passo e nao afeta producao.

## Open Questions

- Nenhuma pendente que altere specs ou tarefas: o escopo foi confirmado como
  inscricao + recuperacao/redefinicao (sem login), com OAuth apenas na
  inscricao. Rotas seguem o padrao em portugues do site (`/introducao`,
  `/download`).
