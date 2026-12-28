# Proposal

## Why

O login e a primeira aplicacao do Design System do Nevoa: ja possui a identidade
dark/violeta desejada, mas ainda usa estilos locais, centralizacao por transform
e medidas que podem cortar o formulario em telas ou janelas pequenas. O piloto
deve consolidar a apresentacao para Web e Electron sem alterar a autenticacao.

## What Changes

- Aplicar o [Design System permanente](../../specs/design-system/spec.md),
  versao documental 0.1, ao login e ao enquadramento nao autenticado do shell.
- Manter a anatomia existente: titulo, subtitulo, email, senha, revelar senha,
  recuperacao, entrar, separador e Google/Microsoft/GitHub.
- Padronizar superficies, Roboto, espacamentos, raios, bordas, contraste,
  foco, hover e active; controles principais com altura minima de 44px.
- Tornar o formulario alcancavel em mobile e janela Electron reduzida:
  centralizar quando couber e permitir rolagem vertical quando nao couber.
- Preservar rail e apresentacao do header autenticado, exceto pela ativacao
  do controle compartilhado de tema. Por revisao explicita do usuario,
  remover Entrar do header deslogado e deixar Inscrever-se no mesmo estilo ghost,
  apontando para `https://4sllan.github.io/nevoa/` em nova aba.
- Tornar o controle de tema existente funcional: preferencia global claro/escuro,
  compartilhada pelo renderer, com persistencia local e escuro como padrao inicial.
- Aplicar a variante clara inicialmente apenas ao login e ao shell deslogado.
  Migrar as demais telas uma por vez, cada uma com sua propria change, imagens
  e aprovacao, sem recolorir automaticamente paginas legadas.
- Propor a evolucao do Design System para contemplar a variante clara.
  A paleta e as imagens claras foram aprovadas pelo usuario, autorizando a
  evolucao 0.2 do catalogo e a implementacao limitada descrita nesta change.
- Entregar imagens da proposta em desktop, tablet, mobile, janela reduzida
  e estados relevantes, antes de qualquer edicao de producao.

Nao incluir nova tela de cadastro/recuperacao, trocar provedores, adicionar
loading, bloquear submit, alterar zoom/configuracao de viewport, instalar
dependencias, ativar Electron ou redesenhar o shell autenticado.

## Capabilities

### New Capabilities

- `login-presentation`: apresentacao visual do login, seus estados existentes
  e acesso aos controles em diferentes tamanhos de viewport Web/Electron,
  incluindo o primeiro consumo da preferencia global de tema, sem alterar
  autenticacao, validacao ou demais contratos funcionais.

### Modified Capabilities

Nenhuma alteracao dos contratos de organizacoes, compartilhamento ou metadados
de requests. O catalogo visual do Design System evolui para a versao 0.2
mediante aprovacao da paleta e das imagens, sem alterar seus requisitos de
preservacao funcional e aprovacao por tela.

## Impact

- Apos aprovacao, arquivos potencialmente envolvidos: `app/components/Login.vue`,
  ramo nao autenticado de `app/pages/index.vue`, classes/estilos deslogados de
  `app/layouts/default.vue` e tokens CSS adicionais em `app/assets/css/main.css`.
- O uso secundario de `Login` em `app/pages/organizations.vue` foi identificado.
  Preservar a condicao de exibicao e garantir compatibilidade visual, sem
  remover esse fallback nem modificar o middleware.
- Intocados: `useAuth`, `useZodForm`, schema de login, plugins Firebase/toast,
  middleware, APIs, estado, banco, mensagens/traducoes e entradas do Electron.
- Excecao funcional expressamente solicitada: estado exclusivamente visual
  compartilhado para tema e persistencia local. A futura implementacao pode
  adicionar um composable TypeScript de tema, inicializacao no cliente, bindings
  no botao e traducoes de acessibilidade para essa acao; nao alterar estado
  de autenticacao, textos do formulario ou preferencias de conta no backend.
- A etapa inicial criou apenas os artefatos; a implementacao visual foi
  autorizada posteriormente por aprovacao explicita do usuario.
- Testes e verificacoes de produto estao adiados a pedido do usuario.
  A validacao estrutural `pnpm spec:check` passou nos 15 itens; isso e validacao
  de artefatos, nao teste funcional. Renderizar imagens nao testa a aplicacao.

## Approval

O usuario respondeu "aprovado" a apresentacao da proposta e a pergunta sobre
implementar o login. A implementacao visual desta change esta autorizada.
Durante a implementacao, solicitou explicitamente restaurar o foco discreto
original dos campos, removendo o anel duplo. Esse ajuste esta em `design.md`.
Testes continuam adiados; a aprovacao visual nao atesta validacao funcional.
O usuario autorizou posteriormente a remocao de Entrar do header e a troca
do destino de Inscrever-se pelo site acima. Essa e a unica mudanca funcional
de navegacao autorizada; submit, autenticacao e demais destinos sao preservados.

O usuario tambem solicitou que o botao de tema funcione no sistema inteiro e
confirmou migracao tela por tela. O escopo planejado passa a incluir uma base
global de preferencia e o login como primeiro consumidor visual. A aprovacao
anterior do layout escuro nao foi usada como aprovacao automatica da paleta clara.
Depois da apresentacao das nove imagens e da paleta, o usuario respondeu "ok"
a pergunta explicita sobre aprovar o claro, atualizar o Design System e
implementar a alternancia. Essa resposta autoriza a extensao de tema planejada.

O estudo da extensao esta em
[design/theme-palette-proposal.md](design/theme-palette-proposal.md), com
imagens candidatas listadas em [design/README.md](design/README.md).
Ele registra a proposta aprovada e sua rastreabilidade; verificacao funcional
da implementacao e conclusao visual das demais telas continuam separadas.
