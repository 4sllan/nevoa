# Estado da entrega e verificacoes adiadas

## Etapa de proposta: historico

- Proposta, delta `login-presentation`, design e tarefas criados.
- Analise estatica do login, dos containers e dos contratos atuais registrada
  em `analysis.md`.
- Dez imagens documentais geradas localmente pelo Chrome a partir de
  `design/reference.html`; processo concluido com exit code 0.
- Previews inspecionados visualmente: desktop, tablet, mobile pt-BR/en,
  janela reduzida no inicio/final, foco, erro, hover e active.
- Os primeiros previews mobile ficaram cortados pela largura minima da janela
  headless. A ilustracao passou a limitar explicitamente a prancheta; os arquivos
  foram regenerados e os previews mobile entregues mostram o conteudo completo.
- `openspec status --change redesign-login --json` identificou os quatro
  artefatos oficiais como existentes e o planejamento como completo.
- O diff dos caminhos de producao permaneceu vazio. As mudancas anteriores em
  `AGENTS.md`, no guia OpenSpec e na change do Design System foram preservadas.

## O que esses resultados significam

Renderizar uma imagem documental e observar presenca de arquivos nao verifica
o comportamento da aplicacao. Nenhum fluxo de login foi executado, e o HTML
de referencia nao e uma implementacao de produto.

Nao foram executados `pnpm test`, `pnpm spec:check`, ESLint, build, verificacoes
automatizadas de links, testes visuais de produto ou autenticacao. O usuario
adiou os testes; nao marcar essa decisao como resultado aprovado.

Nao foi iniciado `pnpm dev`, acessado Firebase/API, lido `.env`, instalado pacote
ou ativado Electron. O renderer desktop das imagens e uma proposta de area
interna, nao evidencia de funcionamento em aplicativo nativo.

## Implementacao autorizada

O usuario aprovou explicitamente o layout e autorizou a implementacao. Em seguida,
rejeitou o anel duplo dos campos e pediu a aparencia anterior. Essa revisao foi
aplicada em email e senha, inclusive autofill, e nas referencias documentais:
borda de 1px e sombra suave violeta, sem o anel duplo.

Arquivos de producao alterados:

- `app/assets/css/main.css`: tokens oficiais adicionais e enquadramento compartilhado
  do conteudo deslogado, sem alterar aliases legados, fonte global ou overflow global.
- `app/components/Login.vue`: template visual e CSS; script, valores, eventos,
  tipos dos controles, provedores e traducoes preservados.
- `app/layouts/default.vue`: classes condicionadas ao usuario deslogado, reserva
  do rail, altura flexivel do header e apresentacao dos controles existentes.
- `app/pages/index.vue`: classe visual deslogada e wrapper do formulario.
- `app/pages/organizations.vue`: mesma classe condicional e wrapper do fallback,
  sem mudar script, condicao de exibicao ou middleware.

Revisao manual do diff: mudancas limitadas a template/classes/CSS. Os scripts dos
componentes e paginas permanecem sem alteracao. Handlers de autenticacao, v-models,
validacoes e condicoes existentes foram mantidos. O header tem a excecao autorizada
abaixo; essa revisao nao e teste funcional.

Prettier foi executado somente nos cinco arquivos de producao alterados.
As mudancas de formatacao que ele produziu no script de organizacoes foram
retiradas para preservar o script original. Nao houve execucao de lint, testes,
build ou verificacao da aplicacao em navegador/Electron pelo assistente.

Os dez PNGs documentais foram regenerados apos a revisao do foco, com exit code 0.
Essa geracao nao iniciou nem verificou a aplicacao.

Revisao posterior do header solicitada pelo usuario: Entrar removido apenas do
header deslogado; Inscrever-se usa sua antiga classe ghost e agora aponta para
`https://4sllan.github.io/nevoa/`, mantendo `target="_blank"` e com protecao
`rel="noopener noreferrer"`. O submit Entrar do formulario nao foi modificado.
Essa troca de destino foi autorizada explicitamente, nao inferida do escopo visual.
O assistente nao acessou o site nem executou o fluxo externo.

Revisao do estado invalido: sombra de foco vermelha suave, sem brilho violeta
por tras, conforme pedido do usuario. O token e substituido somente no input
com erro, incluindo autofill; a validacao e os eventos continuam intactos.

Ultimo ajuste autorizado dos campos: borda de 1 CSS px em todos os estados e
sombra de foco/erro reduzida de 3px para 1px. Medidas registradas no delta
`login-presentation`, no requisito "Contorno fino dos campos", e em `design.md`.
O ajuste nao muda a borda dos botoes/card nem o comportamento dos campos.

## Proposta de tema: entrega documental

Tarefa 4.1 preparada: paleta candidata em
[theme-palette-proposal.md](design/theme-palette-proposal.md), com nove novas
imagens `login-theme-*` no [indice](design/README.md).
O conjunto anterior do escuro nao foi sobrescrito.

Comando executado:

```bash
python3 openspec/changes/redesign-login/design/render-reference.py --theme-proposal
```

Resultado: nove PNGs documentais gerados, saida 0. Revisao visual das nove
ilustracoes: mesmo formulario, CTA e provedores preservados; bordas finas,
erro sem brilho violeta, icones de proxima acao nos dois temas e inicio/fim
do conteudo representados na janela reduzida.
Essa observacao diz respeito somente ao desenho estatico, nao ao produto.

Conforme a orientacao do repositorio, tambem foi executado:

```bash
pnpm spec:check
```

Resultado: `openspec validate --all --strict --no-interactive`,
15 itens aprovados e 0 falhas, incluindo esta change.
Essa e uma validacao estrutural de artefatos; nao verifica login, persistencia,
clique no botao, navegacao, contraste efetivo no produto ou runtime Electron.

Nao foram alterados arquivos de producao ou a especificacao permanente nesta
etapa. A implementacao do tema continua pendente, assim como os testes da
aplicacao. Proximo passo: aprovacao explicita da paleta/imagens claras e da
evolucao do Design System, antes de atualizar a referencia oficial e implementar.

## Implementacao da alternancia aprovada

O usuario respondeu "ok" a pergunta explicita de aprovacao da paleta, do layout
claro, da atualizacao do Design System e da implementacao da alternancia.
O catalogo permanente foi atualizado para 0.2 antes do codigo de tema.

Arquivos da implementacao:

- `app/composables/useTheme.ts`: estado visual compartilhado dark/light,
  chave local `nevoa:theme`, fallback escuro e falhas de armazenamento protegidas.
- `app/plugins/theme.client.ts`: inicializacao no cliente e atributo global
  reativo por `useHead`. No SPA atual, restaura antes da montagem; a eventual
  ativacao futura de SSR possui recuperacao apos montagem para preservar a
  hidratacao inicial. A configuracao `ssr: false` nao foi alterada.
- `app/layouts/default.vue`: controle de tema com alvo 44px, nome acessivel,
  icone da proxima acao e `type="button"`; classe de adesao somente no estado
  deslogado. O controle compartilha a preferencia tambem nas telas legadas,
  mas nao recolore seu conteudo.
- `app/assets/css/main.css`: variante clara limitada a `.nv-theme-scope`,
  sem trocar aliases legados nem aplicar `color-scheme` global.
- `app/components/Login.vue`: fundo de campo/autofill por tema, CTA com texto
  branco, marca GitHub por heranca de cor e foco de erro vermelho de 1px.
  O script do formulario, os bindings e handlers de autenticacao nao mudaram.
- `app/i18n/locales/{en,pt-BR}/common.ts`: somente as duas traducoes da acao
  de tema, preservando as mensagens existentes.

Verificacoes estaticas executadas:

```bash
pnpm exec prettier --write app/assets/css/main.css app/components/Login.vue app/layouts/default.vue app/composables/useTheme.ts app/plugins/theme.client.ts app/i18n/locales/en/common.ts app/i18n/locales/pt-BR/common.ts
pnpm exec eslint app/components/Login.vue app/layouts/default.vue app/composables/useTheme.ts app/plugins/theme.client.ts app/i18n/locales/en/common.ts app/i18n/locales/pt-BR/common.ts
pnpm spec:check
git diff --check -- app/assets/css/main.css app/components/Login.vue app/layouts/default.vue app/i18n/locales/en/common.ts app/i18n/locales/pt-BR/common.ts
```

Resultados: formatacao concluida, ESLint sem erros (saida 0), validacao
estrutural com 15 itens aprovados/0 falhas e diff sem erros de whitespace.
Nao foi usado `pnpm lint` nem `--fix` do ESLint.

Revisao de escopo: unica adesao de tema no template e a do shell deslogado;
as demais telas mantem seus estilos. O atributo global guarda a preferencia,
nao implementa migracao automatica. As alteracoes anteriores do usuario
e deste piloto foram preservadas.

Nao foram executados `pnpm test`, build, abertura da aplicacao, login real,
testes de persistencia/teclado/autofill, comparacao visual em runtime ou Electron.
A tarefa 4.6 e as verificacoes de produto anteriores permanecem pendentes.
A implementacao em codigo e as verificacoes estaticas nao provam que esses
cenarios ja foram validados; nao arquivar a change como totalmente verificada.

As tarefas 1.2 e 2.1 possuem codigo aplicado, mas ficam desmarcadas porque incluem
comparacao visual em execucao ainda adiada. A tarefa 2.3 e as tarefas da secao 3
tambem permanecem pendentes. Nao confundir implementacao com validacao concluida.

## Pendencias

- Verificacoes documentais e funcionais quando essa etapa for autorizada,
  utilizando os cenarios do delta e a matriz de preservacao.
- Comparacao do produto com os PNGs aprovados, incluindo viewport, idiomas,
  estados, erros, scroll e ausencia de regressao nas paginas autenticadas.
- Validacao nativa quando o runtime Electron for ativado, sem corrigir integracoes
  de autenticacao, links ou janela dentro deste escopo visual.

Status atual: **codigo do layout aprovado aplicado, com a revisao de foco pedida
pelo usuario; validacoes Web/Electron e conclusao da change pendentes**.
Nenhum resultado funcional, de responsividade ou de conformidade de contraste
foi presumido a partir do codigo ou das imagens documentais.
