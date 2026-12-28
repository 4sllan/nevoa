# Design

## Context

O site e uma copia do projeto Prosa (Nuxt 4 + `@nuxt/content` + `@nuxt/ui` +
`@nuxtjs/i18n`, estatico para GitHub Pages em `4sllan.github.io/nevoa`). Os
downloads resolvem artefatos via API do GitHub apontando para `4sllan/Prosa`.
O nevoa-app (repo privado, Electron) possui Design System proprio (`--nv-*`,
escuro/violeta, variante clara, Roboto) e login aprovado em
`app/components/Login.vue`, copiado como referencia para
`openspec/changes/redesign-login` deste repo — a ser removido apos o design
ficar pronto. Auth do site usa o mesmo projeto Firebase do nevoa-app (`nevoa-f40e4`),
somente com configuracao publica no cliente.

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
- Registro do protocolo `nevoa://` no Electron: tratado no change
  `add-nevoa-deep-link` do nevoa-app; o site apenas emite o link.
- Testes automatizados novos e pipelines de release.

## Decisions

### Cliente Firebase via SDK `firebase` + `useFirebaseAuth()`

Composable `useFirebaseAuth()` inicializa `initializeApp`/`getAuth` de forma
lazy com a configuracao publica do projeto `nevoa-f40e4` (a mesma do
nevoa-app, embutida no codigo — configuracao Firebase e publica por desenho).
Supabase foi considerado antes, mas o plano gratuito limita o envio de
e-mails e o app ja roda Firebase; usar o mesmo projeto evita migracao e
mantem uma unica base de contas.

### Rotas + callback

O site nao tem login (permanece no nevoa-app); as rotas de auth sao:

- `/inscricao` (cadastro com e-mail/senha e provedores OAuth).
- `/recuperar-senha` (solicitar e-mail de redefinicao).
- `/redefinir-senha` (definir nova senha, acessada pelo link do e-mail com
  sessao de recovery).
- `/auth/callback`: ponto unico de retorno de e-mails do Firebase;
  le `mode`/`oobCode` (verifyEmail -> `applyActionCode`, resetPassword ->
  redireciona para `/redefinir-senha` com o codigo) e tambem serve de
  continueUrl pos-handler hospedado. OAuth usa `signInWithPopup` na propria
  inscricao. O console Firebase cobre dominio autorizado e action URLs.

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
tela de inscricao, chamando `signInWithPopup` com `GoogleAuthProvider`,
`OAuthProvider('microsoft.com')` e `GithubAuthProvider`. Configuracao de
cada provedor fica como tarefa do console Firebase, nao de codigo.

### Rebranding por configuracao, nao por refactor

`siteName`, logo (`/logotipo-nevoa.png` + favicon), links do GitHub,
`baseUrl` do i18n e textos localizados mudam em `app.config.ts`,
`nuxt.config.ts`, `package.json`, `public/` e `i18n/locales/*`. Componentes
de download ganham a origem `4sllan/nevoa` (uma constante por componente ou
um composable `useNevoaRelease()` compartilhado — preferido para evitar URL
duplicada em `DownloadButton`, `DownloadLinks` e conteudo).

### Arte do hero

Usar screenshots reais das telas do nevoa-app (mockups de alta fidelidade ja
existentes em `openspec/changes/*/design/` do nevoa-app) copiadas para
`public/screenshots/` do site: request editor no hero, projetos e
organizacoes nas features. Escolhido em vez de imagem gerada por refletir o
produto real.

### Deep-link `nevoa://` de retorno ao app

Os estados de sucesso da inscricao oferecem a acao "Voltar ao app" apontando
para `nevoa://auth/signup`, via prop `appLink` do `AuthCard.vue`. O site so
emite esse unico URL, somente pos-cadastro; o contrato completo
(`nevoa://auth/<fluxo>` e `nevoa://app/<rota>` com mapa host/path -> rota) e
o registro do protocolo ficam no change `add-nevoa-deep-link` do nevoa-app.
Sem o app instalado/protocolo registrado, o link nao abre nada e o site nao
quebra.

## Risks / Trade-offs

- Action URLs/dominio autorizado do Firebase esquecidos → e-mails de
  confirmacao/recovery e OAuth quebram. → Mitigar com checklist de dashboard no `tasks.md` e
  documentacao no README/design.
- Config do Firebase e publica por desenho; segredos server-side nunca
  entram no site estatico. → `.env.example` mantem apenas `FIREBASE_API_KEY`
  vazia (override opcional; o default publico fica no codigo).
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
2. Dependencia `firebase`, composable `useFirebaseAuth()`, rotas e traducoes.
3. Configurar console Firebase (dominio autorizado, action URLs, provedores).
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
