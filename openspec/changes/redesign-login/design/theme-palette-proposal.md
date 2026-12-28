# Proposta de evolucao do Design System: claro/escuro

Status: **paleta e imagens aprovadas; codigo do piloto implementado**.
O usuario respondeu "ok" a solicitacao explicita de aprovacao da paleta,
do layout claro, da atualizacao do Design System e da alternancia.
Este documento preserva o estudo aprovado; a referencia permanente passa a
ser o Design System 0.2. Aprovacao nao e verificacao funcional.

## Objetivo e justificativa

O usuario solicitou que o controle de tema funcione globalmente, mas confirmou
que a migracao deve acontecer tela por tela. A base global de preferencia tera
o login como primeiro consumidor visual, sem recolorir telas legadas.

O escuro continua sendo o padrao inicial e a referencia principal de identidade.
O claro troca as superficies, nao o layout, a marca ou os fluxos: fundo cinza
frio, card branco em camadas, texto grafite, campos brancos, sombra neutra
discreta e a mesma acao principal violeta.

## Tokens claros propostos

Os nomes existentes mantem seu papel semantico. Valores escuros continuam sendo
os da referencia atual, exceto pelos tokens adicionais documentados abaixo.
Os valores desta tabela sao propostos, nao extraidos de uma tela clara existente.

| Papel | Token | Valor claro proposto |
| --- | --- | --- |
| Fundo principal | `--nv-bg` | `#f4f5f8` |
| Fundo secundario / shell | `--nv-bg-secondary` | `#ffffff` |
| Superficie base | `--nv-surface` | `#ffffff` |
| Superficie profunda | `--nv-surface-deep` | `#f8f9fc` |
| Superficie elevada / hover | `--nv-surface-raised` | `#eceff5` |
| Fundo de campo/provedor | `--nv-field-bg` | `#ffffff` |
| Borda decorativa | `--nv-border` | `rgb(24 25 34 / 12%)` |
| Borda de controle | `--nv-border-control` | `#737b8c` |
| Borda hover | `--nv-border-hover` | `#525968` |
| Texto principal | `--nv-text` | `#181922` |
| Texto secundario | `--nv-text-secondary` | `#525968` |
| Texto desabilitado | `--nv-text-disabled` | `#808797`, somente para estado ja desabilitado |
| Placeholder | `--nv-text-placeholder` | `#6b7280` |
| Texto sobre primaria | `--nv-text-on-primary` | `#ffffff` |
| Primaria inicio / fim | `--nv-primary`, `--nv-primary-end` | `#7100bc`, `#9333ea`, sem mudanca |
| Primaria hover inicio / fim | `--nv-primary-hover`, `--nv-primary-hover-end` | `#7e00d2`, `#a042f5`, sem mudanca |
| Primaria active | `--nv-primary-active` | `#6500a8`, sem mudanca |
| Links | `--nv-secondary` | `#7100bc` |
| Link hover | `--nv-secondary-hover` | `#6500a8` |
| Foco de botoes/links | `--nv-focus` | `#7100bc` |
| Superficie hover / active | `--nv-hover`, `--nv-active` | grafite `#181922` a 5% / 10% |
| Sucesso | `--nv-success` | `#15803d` |
| Atencao | `--nv-warning` | `#a16207` |
| Erro | `--nv-error` | `#b91c1c` |
| Informacao | `--nv-info` | `#1d4ed8` |

Fundos semanticos continuam usando a cor correspondente a 12% e bordas a 45%,
sempre acompanhados de texto/icone. Este piloto ilustra apenas o erro ja existente;
nao adiciona mensagens, estados desabilitados ou novos feedbacks ao formulario.

### Gradientes, sombras e foco fino

| Token | Valor claro proposto |
| --- | --- |
| `--nv-gradient-surface` | `linear-gradient(180deg, #ffffff, #f8f9fc)` |
| `--nv-gradient-ambient` | `radial-gradient(ellipse at 50% 100%, rgb(113 0 188 / 4%), transparent 70%)` |
| `--nv-shadow-card` | `0 25px 50px -12px rgb(24 25 34 / 14%)` |
| `--nv-shadow-primary` | `0 4px 14px rgb(113 0 188 / 16%)` |
| `--nv-login-focus-border` | `#8b28d6`, mantido do login escuro |
| `--nv-login-focus-shadow` | `0 0 0 1px rgb(139 40 214 / 25%)`, mantido |
| `--nv-login-error-focus-shadow` | `0 0 0 1px rgb(185 28 28 / 20%)` |

O gradiente primario continua `linear-gradient(135deg, #7100bc, #9333ea)`.
Seu hover e active tambem permanecem. Nao tornar preto o texto do CTA ao
trocar o texto geral para grafite.

Campos mantem borda de 1 CSS px e sombra externa de foco de apenas 1 CSS px,
sem separacao ou anel duplo. No erro, borda e sombra usam somente vermelho.
Os tokens finos do login nao substituem o foco de teclado dos demais controles.
Autofill deve usar o fundo do campo do tema, preservando texto, caret e o foco.

## Complementos semanticos propostos

- `--nv-field-bg`: separa o fundo dos controles do fundo geral. No escuro,
  usa `var(--nv-bg)`; no claro, branco. Evita clarear todos os fundos do app
  para conseguir um campo branco.
- `--nv-text-on-primary`: branco nos dois temas, independente de `--nv-text`.
- `--nv-login-error-focus-shadow`: sombra vermelha de 1px por tema. No escuro,
  `0 0 0 1px rgb(248 113 113 / 20%)`; no claro, o valor da tabela.

Sem nova familia tipografica, escala, medida de controle ou dependencia.
Roboto, card, ordem de leitura, espacos, rail de 55px, header e responsividade
sao os mesmos da versao escura. As marcas Google e Microsoft mantem suas cores;
GitHub usa a versao monocromatica clara no escuro e escura no claro, nunca violeta.
O logotipo Nevoa nao e substituido ou redesenhado.

## Imagens candidatas

| Referencia | Dimensoes | O que submeter a aprovacao |
| --- | --- | --- |
| [Claro desktop](login-theme-light-desktop.png) | 1440x900 | Paleta, card e controle com lua para ativar o escuro |
| [Claro mobile](login-theme-light-mobile.png) | 360x800 | Mesma anatomia em largura reduzida |
| [Claro mobile en](login-theme-light-mobile-en.png) | 360x800 | Expansao dos textos existentes |
| [Claro com foco](login-theme-light-focus.png) | 1440x900 | Borda e sombra de 1px |
| [Claro com erro](login-theme-light-errors-mobile.png) | 360x900 | Vermelho sem brilho violeta |
| [Claro janela: inicio](login-theme-light-window-top.png) | 800x600 | Inicio do card em area interna reduzida |
| [Claro janela: final](login-theme-light-window-bottom.png) | 800x600 | Ultimo provedor apos scroll |
| [Escuro: controle proposto](login-theme-dark-desktop.png) | 1440x900 | Sol indica a acao de ativar o claro |
| [Escuro mobile: controle proposto](login-theme-dark-mobile.png) | 360x800 | Mesmo criterio em largura reduzida |

Sao ilustracoes estaticas do HTML documental. O controle representado nao e
um botao funcional e a preferencia nao e salva por esse documento.
Nao sao capturas da aplicacao, testes de dispositivo ou evidencia nativa Electron.

## Impactos e limites

Com a aprovacao, o catalogo permanente passa a permitir a variante clara
opt-in, mantendo o escuro como padrao inicial. A antiga proibicao de introduzir
tema claro sem evolucao aprovada foi reconciliada no Design System 0.2.

A implementacao adiciona a preferencia visual compartilhada,
persistencia local e bindings do controle. Aplica as variaveis claras apenas
ao login e ao shell deslogado, sem trocar aliases legados ou usar `.light *`.
As demais telas continuam com seu visual atual e usam a mesma preferencia
somente quando forem migradas com change e aprovacao proprias.

Nenhuma mudanca em autenticacao, validacoes, valores, provedores, banco ou APIs.
O link Inscrever-se continua apontando para `https://4sllan.github.io/nevoa/`
em nova aba. O controle de tema apenas alternara preferencia visual.
Web e Electron compartilham o contrato, nao sincronizam automaticamente seus
armazenamentos por conta ou entre origens diferentes.

## Verificacao e aprovacao

As escolhas visam os mesmos alvos de contraste do Design System. Nao declarar
conformidade somente a partir da tabela: composicao, estados, autofill e
contraste efetivos permanecem para a verificacao futura autorizada.

Os PNGs sao gerados localmente sem iniciar a aplicacao ou acessar autenticacao.
Testes funcionais e nativos permanecem adiados. Aprovacao da proposta visual
nao equivale a verificacao funcional.

**Aprovacao registrada:** paleta clara, imagens e evolucao do Design System
autorizadas. Verificacoes funcionais e nativas permanecem pendentes.
