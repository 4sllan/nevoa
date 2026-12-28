# site-auth Specification

## Purpose

Fornecer as telas publicas de autenticacao do site do Nevoa — inscricao e
recuperacao/redefinicao de senha — usando Firebase Auth (mesmo projeto `nevoa-f40e4` do nevoa-app) e a
identidade visual aprovada do nevoa-app, para que o visitante crie sua conta e recupere acesso
pelo site estatico. O login permanece no nevoa-app.

## Requirements

### Requirement: Identidade visual das telas de autenticacao

As telas de inscricao e de recuperacao/redefinicao de senha SHALL seguir o
Design System do Nevoa (tema escuro padrao, acento violeta, tokens `--nv-*`),
com a mesma anatomia do card de login do nevoa-app: titulo, subtitulo, campos
com borda fina, botao primario em gradiente e separador de provedores.

#### Scenario: Abrir a inscricao

- **WHEN** o visitante acessa a pagina de inscricao
- **THEN** o formulario aparece em card centralizado de largura limitada,
  com fundo dark, card grafite e acento violeta
- **AND** a anatomia e os estados visuais correspondem ao layout aprovado do
  nevoa-app

#### Scenario: Abrir em viewport estreito

- **WHEN** qualquer tela de autenticacao e aberta em 360 CSS px de largura
- **THEN** card, campos, mensagens e acoes cabem na largura util, sem
  rolagem horizontal
- **AND** todos os controles permanecem alcancaveis com rolagem vertical
  quando a altura nao for suficiente

### Requirement: Inscricao com email e senha

A pagina de inscricao SHALL criar conta no Firebase Auth com email e senha,
exigindo confirmacao de senha compativel, revelar/ocultar senha e informando
ao visitante o proximo passo de confirmacao por e-mail quando aplicavel.

#### Scenario: Cadastro com e-mail pendente de confirmacao

- **WHEN** o visitante envia um cadastro valido e o projeto exige confirmacao
- **THEN** o site informa que um e-mail de confirmacao foi enviado
- **AND** o link do e-mail retorna para a rota de confirmacao do site
  configurada no Firebase

#### Scenario: Senhas divergentes

- **WHEN** senha e confirmacao de senha nao coincidem
- **THEN** o site exibe erro de validacao local sem chamar o Firebase

#### Scenario: Cadastro rejeitado pelo Firebase

- **WHEN** o Firebase Auth rejeita o cadastro (e-mail ja usado, senha fraca)
- **THEN** o site exibe a mensagem de erro correspondente traduzida
- **AND** os campos mantem os valores digitados, sem recarga de pagina

### Requirement: Recuperacao e redefinicao de senha

A pagina de recuperacao SHALL enviar e-mail de redefinicao via Firebase Auth
e a rota de redefinicao SHALL permitir definir uma nova senha a partir do link
recebido, a partir do codigo de acao (`oobCode`) valido do link.

#### Scenario: Solicitar redefinicao

- **WHEN** o visitante informa um e-mail na pagina de recuperacao
- **THEN** o Firebase envia o e-mail de redefinicao para a rota configurada
- **AND** o site confirma o envio sem revelar se a conta existe

#### Scenario: Definir nova senha

- **WHEN** o visitante chega pelo link de recuperacao com `oobCode` valido
- **THEN** o site apresenta campos de nova senha e confirmacao
- **AND** ao enviar, a senha e atualizada no Firebase e o visitante recebe
  confirmacao orientando a voltar ao aplicativo

#### Scenario: Link de recuperacao invalido ou expirado

- **WHEN** o visitante abre a rota de redefinicao sem `oobCode` valido
- **THEN** o site informa que o link expirou e oferece retorno a pagina de
  recuperacao para solicitar um novo

### Requirement: Provedores OAuth na inscricao

A tela de inscricao SHALL oferecer cadastro pelos provedores Google, Microsoft
e GitHub via Firebase Auth, com os mesmos botoes e icones do layout do
nevoa-app, retornando ao site apos o fluxo do provedor.

#### Scenario: Inscrever-se com provedor

- **WHEN** o visitante aciona Google, Microsoft ou GitHub na inscricao
- **THEN** o fluxo OAuth do Firebase inicia (popup/redirect) e o retorno e
  direcionado para a rota de callback do site
- **AND** os icones e a ordem dos provedores seguem o layout do nevoa-app

### Requirement: Navegacao para as telas de autenticacao

O header do site SHALL expor Inscrever-se apontando para a tela de cadastro,
e as telas de autenticacao SHALL oferecer retorno ao site e entre recuperacao
e inscricao. O site SHALL NOT exibir tela de login; o login permanece no
nevoa-app.

#### Scenario: Acessar inscricao pelo header

- **WHEN** o visitante aciona Inscrever-se no header do site
- **THEN** a tela de inscricao abre dentro do site, sem aba externa

#### Scenario: Voltar da recuperacao

- **WHEN** o visitante esta na pagina de recuperacao ou redefinicao
- **THEN** ha caminho de retorno para a inscricao e para a pagina inicial

### Requirement: Retorno ao aplicativo apos cadastro

Os estados de sucesso da inscricao SHALL oferecer a acao "Voltar ao app"
apontando para o deep-link `nevoa://auth/signup`. O tratamento do protocolo
`nevoa://` e responsabilidade do nevoa-app; sem o app instalado, o link nao
abre nada e o site nao quebra.

#### Scenario: Cadastro concluido no site

- **WHEN** a inscricao termina em estado de sucesso (e-mail de confirmacao
  enviado ou OAuth concluido)
- **THEN** o card exibe um botao "Voltar ao app" com destino
  `nevoa://auth/signup`
- **AND** o retorno ao site permanece disponivel

### Requirement: Configuracao publica e segredos

O site SHALL usar apenas a configuracao publica do Firebase (apiKey,
authDomain, projectId e demais campos publicos), e SHALL NOT embutir qualquer
credencial server-side. O dominio `4sllan.github.io` SHALL estar autorizado no
Firebase Authentication e as action URLs de e-mail SHALL apontar para as rotas
de confirmacao e redefinicao do site.

#### Scenario: Inspecionar bundle publicado

- **WHEN** o site e gerado para publicacao
- **THEN** nenhum segredo server-side esta presente no bundle ou em
  `public/`
- **AND** as rotas de retorno de e-mail e OAuth estao cobertas pelas
  action URLs e dominios autorizados configurados no Firebase

### Requirement: Localizacao das telas

As telas de autenticacao SHALL ter textos traduzidos em pt, en e es, seguindo
a estrategia i18n existente do site, sem texto fixo em um unico idioma.

#### Scenario: Alternar idioma na inscricao

- **WHEN** o visitante abre a inscricao em outro locale
- **THEN** titulo, labels, placeholders, botoes, erros e links aparecem no
  idioma selecionado
- **AND** o layout acomoda o crescimento dos textos sem quebra
