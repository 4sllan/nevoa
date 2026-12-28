# Tasks

## 1. Rebranding Nevoa

- [x] 1.1 Atualizar `siteName`, `header.title`, `header.logo` e links GitHub em `app/app.config.ts` para Nevoa/`4sllan/nevoa`; verificar que header e footer nao mencionam Prosa
- [x] 1.2 Atualizar `i18n.baseUrl` em `nuxt.config.ts` para `https://4sllan.github.io/nevoa` e `name` em `package.json` para `nevoa`; verificar `pnpm dev` sem erros
- [x] 1.3 Criar/adicionar `public/logotipo-nevoa.png` e favicon do Nevoa (derivados da identidade violeta do nevoa-app); remover `logotipo-prosa.png`; verificar render do logo no header
- [x] 1.4 Reescrever textos `landing.*`, `downloads.*` e SEO nos locales `i18n/locales/{pt,en,es}.json` e frontmatter de `content/**` para o Nevoa (plataforma de desenvolvimento/teste de APIs); verificar as 3 locales sem restos de "Prosa" via `rg -i prosa`
- [x] 1.5 Reescrever o conteudo do hero/features/cards (componentes `app/components/content/Landing*.vue` e textos i18n) descrevendo o Nevoa; verificar a pagina inicial em `pnpm dev`

## 2. Downloads a partir de 4sllan/nevoa

- [ ] 2.1 Criar composable `useNevoaRelease()` (ou constante compartilhada) com a origem `api.github.com/repos/4sllan/nevoa` e `github.com/4sllan/nevoa/releases`; verificar que nenhum arquivo referencia `4sllan/Prosa` via `rg -i "4sllan/prosa"`
- [ ] 2.2 Atualizar `DownloadButton.vue`, `DownloadLinks.vue` e `content/*/2.download.md` para usar a origem do Nevoa; verificar que o botao detecta plataforma e o fallback leva a releases do Nevoa
- [ ] 2.3 Atualizar links restantes de marca (releases page, toc links, footer) em `app.config.ts`; verificar manualmente cada link

## 3. Base de autenticacao Supabase

- [ ] 3.1 Adicionar `@supabase/supabase-js` como dependencia e rodar `pnpm install`; verificar import sem erro
- [ ] 3.2 Mapear `runtimeConfig.public.supabaseUrl`/`supabasePublishableKey` em `nuxt.config.ts` a partir das variaveis do `.env`; verificar valores acessiveis no cliente
- [ ] 3.3 Criar composable `useSupabase()` com `createClient` lazy; verificar instancia unica no client
- [ ] 3.4 Adicionar tokens `--nv-*` do Design System do nevoa-app (subconjunto das telas de auth) em CSS escopado das telas de autenticacao; verificar nao vazamento de estilos para o restante do site

## 4. Telas de autenticacao

- [ ] 4.1 Criar componente compartilhado `AuthCard.vue` (anatomia do `Login.vue` do nevoa-app: titulo, subtitulo, campos, olho, gradiente primario, separador, provedores); verificar render desktop e 360px
- [ ] 4.2 Criar pagina `/inscricao` com email, senha, confirmacao, OAuth Google/Microsoft(`azure`)/GitHub e mensagem de confirmacao de e-mail; verificar cadastro real contra o projeto Supabase
- [ ] 4.3 Criar pagina `/recuperar-senha` com envio de e-mail de redefinicao e confirmacao neutra; verificar recebimento do e-mail
- [ ] 4.4 Criar pagina `/redefinir-senha` com nova senha + confirmacao dentro de sessao de recovery e estado de link expirado; verificar fluxo completo a partir do e-mail
- [ ] 4.5 Criar `/auth/callback` roteando retornos de confirmacao, recovery e OAuth para as telas corretas; verificar os tres fluxos de retorno
- [ ] 4.6 Adicionar link Inscrever-se no `AppHeader.vue`; adicionar links cruzados (inscricao ↔ recuperar-senha, voltar ao site); verificar navegacao
- [ ] 4.7 Adicionar traducoes das telas de auth em `i18n/locales/{pt,en,es}.json`; verificar as 3 locales renderizando completas

## 5. Configuracao Supabase e validacao

- [ ] 5.1 Registrar no dashboard Supabase Site URL `https://4sllan.github.io/nevoa/` e Redirect URLs das rotas de callback/redefinicao (incluindo variantes de locale); verificar e-mails retornando ao site
- [ ] 5.2 Habilitar provedores Google, Azure (Microsoft) e GitHub no Supabase; verificar cada botao da inscricao
- [ ] 5.3 Garantir `pnpm generate` servindo rotas de auth em hosting estatico (prerender ou fallback 404); verificar link de e-mail abrindo corretamente na build gerada
- [ ] 5.4 Verificar que nenhum segredo esta no bundle: `rg -i "sb_secret|service_role" .output/public` retorna vazio

## 6. Arte do hero e limpeza

- [ ] 6.1 Gerar imagem de alta fidelidade do hero do Nevoa em `openspec/changes/launch-nevoa-site/design/` e obter aprovacao do usuario antes de virar asset; verificar imagem aprovada registrada
- [ ] 6.2 Substituir a arte de chat do `LandingHero.vue`/assets pelo visual aprovado do Nevoa; verificar hero final na pagina inicial
- [ ] 6.3 Remover `openspec/changes/redesign-login` (referencia temporaria do nevoa-app); verificar `openspec list` sem a referencia
- [ ] 6.4 Rodar `npx openspec validate --all` e `pnpm dev` final; verificar specs validas e site funcionando

## Workflow follow-up

- Apos implementacao completa, seguir o workflow `openspec-archive-change` para arquivar esta change.
