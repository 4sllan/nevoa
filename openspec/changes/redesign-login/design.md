# Design

## Context

Ver [proposal.md](proposal.md) para o escopo,
[analysis.md](analysis.md) para a estrutura e invariantes atuais e
[delta](specs/login-presentation/spec.md) para os resultados observaveis.
A identidade agora segue a versao 0.2 do
[Design System permanente](../../specs/design-system/spec.md).

O piloto e uma aplicacao da identidade existente, nao uma nova direcao visual.
O componente e compartilhado pela home e pelo fallback de organizacoes; o shell
e compartilhado com as paginas autenticadas. Portanto, o isolamento dos estilos
deslogados e uma decisao central, nao uma migracao global de layout.

Extensao solicitada posteriormente: tornar o controle de tema funcional no
sistema inteiro, mas adaptar visualmente uma tela de cada vez. O login e o
primeiro consumidor. O inventario de `analysis.md` descreve o ponto de partida;
a antiga restricao de nao implementar o botao de tema foi substituida somente
pela autorizacao especifica descrita neste documento.

## Goals / Non-Goals

**Goals:**

- Transformar o estudo inicial em uma proposta especifica, com medidas,
  responsividade, estados e limites claros para Web e Electron.
- Tornar o formulario alcancavel em pouca altura e legivel em largura reduzida.
- Preservar autenticacao, regras e layout das telas ainda nao migradas.
- Planejar uma preferencia global de tema, com persistencia local, consumida
  primeiro pelo login e pelo shell deslogado.

**Non-Goals:**

- Alterar scripts de autenticacao, schema, eventos, validacao, estado ou rotas,
  exceto pelo link Inscrever-se e pelo estado/evento exclusivamente visual de
  tema explicitamente solicitados. Estado de negocio continua fora do escopo.
- Criar novas telas, CTAs, loading, disabled, recursos de acessibilidade com
  nova interacao ou integracoes desktop.
- Reativar Electron, modificar moldura, alterar configuracao de zoom ou
  validar a aplicacao nesta fase. O usuario adiou os testes.
- Recolorir todas as telas, trocar aliases globais legados ou implementar a
  variante clara antes de aprovar sua paleta e suas imagens.

## Decisions

### 1. Composicao e anatomia

Preservar rail de 55px e header de 50px. A area util do login comeca ao lado
do rail e abaixo do header, sem descontar essas medidas duas vezes.

Ordem dentro do card:

1. Titulo 22px/28px, peso 700, seguido do subtitulo 14px/21px.
2. Email e senha com labels 12px/18px, peso 600, tracking 0.05em.
3. Recuperacao alinhada a direita e submit ocupando a largura do formulario.
4. Separador com o texto existente.
5. Google, Microsoft e GitHub empilhados, nessa ordem, com as marcas existentes.

O wrapper tem max-width 420px, incluindo 16px de respiro de cada lado; o card
visivel chega a 388px. No mobile, a area util e viewport menos rail, o wrapper
ocupa essa largura e mantem o respiro lateral. Padding interno do card: 28px
horizontal e 32px vertical; abaixo de 640px, horizontal de 16px.

Nao adicionar painel promocional ou novo logotipo dentro do formulario.
O usuario solicitou posteriormente remover Entrar do header e manter somente
Inscrever-se, com o visual ghost de Entrar, alem do controle de tema existente.
O Entrar do formulario permanece. Inscrever-se aponta para
`https://4sllan.github.io/nevoa/`, mantendo abertura em nova aba.

Alternativa rejeitada: uma tela de login totalmente nova com hero/coluna lateral,
que ampliaria escopo e deixaria de consolidar a referencia escolhida.

### 2. Isolamento e rolagem

Na implementacao futura, substituir apenas a centralizacao do `Login` por
posicionamento em fluxo. O enquadramento vem do container de login; o componente
nao assume que a pagina inteira tem o mesmo tamanho da janela.

Usar o estado de autenticacao ja existente somente para selecionar classes
visuais do shell e da home. Nao criar novo estado, watcher, composable ou evento
de autenticacao. A infraestrutura visual de tema da secao 6 e uma excecao
autorizada, independente desse enquadramento e do estado de negocio.
Aplicar estilos de superficie, padding, altura util e scroll somente ao ramo
nao autenticado. Nao mudar `overflow` global nem a matematica do drawer.

A area rolavel tem a altura util do viewport, com fallback `vh` e preferencia
por `dvh`. O conteudo interno tem altura minima de 100% e cresce conforme o card.
Assim, a centralizacao nao produz offset negativo: se o card nao couber, a
rolagem comeca no topo e permite chegar ao ultimo provedor. Nao dar altura fixa
ao card, esconder overflow ou reduzir fontes para encaixar.

O fallback de organizacoes deve receber o mesmo enquadramento apenas dentro
do seu `v-else`, se necessario; nao alterar sua logica de exibicao.

Alternativa rejeitada: liberar scroll de `html` para todo o sistema ou aplicar
novos offsets no main autenticado, causando regressao nas demais telas.

### 3. Tokens, estados e limites de estilo

Consumir os nomes `--nv-*` do documento permanente. Declarar somente os tokens
necessarios, sem redefinir `--color-primary`, `--color-tertiary` ou familias
globais. Nao criar novo conjunto de valores para o login.

| Elemento | Proposta |
| --- | --- |
| Fundo e card | Fundo `--nv-bg`, luz `--nv-gradient-ambient`, card `--nv-gradient-surface`, borda decorativa e sombra oficiais |
| Campos | Fundo profundo, borda de 1px `--nv-border-control`, placeholder `--nv-text-placeholder`, raio 8px e altura minima 44px; sombra externa de foco/erro limitada a 1px |
| Revelar senha | Mesmo icone de 18px; alvo visual de 44x44px, dentro da altura do campo |
| CTA | Gradiente primario, texto branco, 44px, sombra oficial; hover em gradiente hover e active em primaria active, sem scale |
| Provedores | Superficie profunda, borda de controle, 44px, gap 8px; hover com superficie elevada |
| Header deslogado | Tema e Inscrever-se com alvo minimo de 44px; Inscrever-se ghost, sem borda visivel nem fundo persistente, como era Entrar; link externo solicitado pelo usuario |
| Foco | Campos: borda fina e sombra suave originais, conforme ajuste explicito do usuario; botoes e links mantem o anel de teclado do Design System |
| Erro | Mesma mensagem existente, texto/borda `--nv-error`; foco usa sombra vermelha suave, sem brilho violeta por tras |
| Autofill | Fundo `--nv-field-bg`, texto e caret do tema, preservando o tratamento visual existente |
| Movimento | Apenas cor, borda e sombra, 150-200ms; sem deslocamento do card ou efeitos no clique |

O erro e o foco devem coexistir. Hover/active nao mudam o tamanho do controle.
Nao reservar espaco de erros inexistentes com mensagens novas: quando houver erro,
o card cresce e o layout rola. Nao desenhar spinner, bloquear submit ou desabilitar
provedores durante chamada, porque esses estados nao existem no componente.

Revisao solicitada pelo usuario durante a implementacao: remover dos campos
de email/senha o anel duplo, considerado muito grosso, e restaurar o foco
anterior. Tokens locais do componente: `--nv-login-focus-border: #8b28d6`
e `--nv-login-focus-shadow: 0 0 0 1px rgb(139 40 214 / 25%)`.
A borda continua com 1px, sem separacao nem segunda linha opaca. O mesmo
tratamento vale para autofill. A identidade global de foco nao e alterada;
trata-se de um ajuste especifico do login autorizado diretamente pelo usuario.
O contraste desse foco legado nao deve ser anunciado como conforme ao alvo
do Design System sem verificacao; a ressalva estatica anterior permanece.
Em revisao posterior, o usuario solicitou eliminar o brilho roxo no campo
invalido. Quando ha erro, o token local de sombra de foco e substituido por
`--nv-login-error-focus-shadow`: vermelho claro no escuro e vermelho profundo
no claro, sempre com 1px, inclusive no autofill; sem foco, permanece somente
a borda vermelha. Nao alterar a logica que produz ou limpa erros.
Medida final solicitada pelo usuario: borda de 1 CSS px em normal, hover, foco
e erro, sem engrossar no foco. O halo suave foi reduzido de 3px para 1px, sem
separacao ou contorno duplo. Essa regra e especifica dos campos de email/senha;
nao alterar as bordas do card, botoes ou o foco de teclado dos outros controles.

Alternativa rejeitada: migrar todos os botoes/cards do projeto junto com o login
ou extrair uma biblioteca de componentes antes de provar este primeiro uso.

### 4. Responsividade e ambientes

| Area | Comportamento |
| --- | --- |
| Desktop 1440x900 | Card centralizado na area util, com largura limitada |
| Notebook / renderer 1024x768 | Mesmo card, sem esticar controles; usar scroll se necessario |
| Tablet 768x1024 | Mesma coluna unica e centralizacao; nao criar layout alternativo |
| Mobile 360x800 | Card mais estreito, padding interno menor, textos quebram e header usa largura intrinseca |
| Janela 800x600 | Header/rail preservados, card alinhado ao inicio da regiao rolavel e provedores acessiveis por scroll |
| Erros / textos longos | Crescimento natural da altura, sem sobreposicao ou acoes ocultas |
| Menos de 360px | Nao impor largura minima global; permitir quebra de grupos do header, aumentando sua altura visual apenas se necessario e mantendo o conteudo fora dele |

A altura de 50px do header e a referencia normal, nao justificativa para cortar
texto em zoom ou largura extrema. Se houver wrap, a area rolavel deve descontar
a altura real do header por layout flex/grid, nao por uma constante duplicada.
Nas resolucoes fotografadas o header permanece em uma linha.

Web e renderer Electron compartilham o mesmo desenho. As imagens Electron
representam somente o conteudo interno; nenhuma escolha de barra customizada,
traffic lights ou botoes de janela e feita aqui.

O metadata viewport atual restringe pinch zoom e permanece intocado. A futura
verificacao de zoom desktop de 200% nao deve ser confundida com uma correcao
da configuracao de zoom mobile.

### 5. Evidencia visual documental

O [indice de imagens](design/README.md) identifica resolucao, estado, ambiente
e limites de cada captura. `design/reference.html` e um desenho HTML estatico
apenas para gerar imagens especificas do layout, nao um novo componente
de producao, pagina de login funcional ou arquivo a importar no Nuxt.

Dados e estados das ilustracoes sao ficticios/predefinidos. Nenhum formulario
se conecta ao Firebase, API ou servico externo.

### 6. Tema global com migracao incremental

#### Escopo autorizado e etapa atual

O usuario escolheu "Sistema inteiro" para o controle de tema e esclareceu que
a adaptacao deve continuar tela por tela. Isso autoriza planejar uma base
compartilhada, nao migrar todo o produto de uma vez.

O usuario respondeu "ok" a solicitacao explicita de aprovar a paleta, as imagens,
a atualizacao do Design System e a implementacao da alternancia. Aprovacao
anterior do escuro nao foi usada para autorizar silenciosamente o claro.
As referencias anteriores foram preservadas; o conjunto `login-theme-*`
registra as variantes aprovadas. As imagens continuam sendo ilustracoes,
nao evidencia de funcionamento da aplicacao.

A [proposta de paleta](design/theme-palette-proposal.md) documenta os valores
claros e a evolucao sugerida do Design System. O [indice](design/README.md)
separa as nove imagens aprovadas dos PNGs anteriores. A extensao foi
implementada em codigo, com verificacoes funcionais e nativas ainda pendentes.

#### Preferencia compartilhada

O composable TypeScript `app/composables/useTheme.ts` usa `useState` para
compartilhar a preferencia, sem dependencia nova. Valores: `dark` e `light`.
O estado pertence a apresentacao; nao usar Firebase, API, sessao, banco,
preferencia de conta ou composable de autenticacao para salva-lo.

Decisoes implementadas:

- Escuro na primeira abertura, sem modo automatico nesta etapa.
- Armazenamento local na chave `nevoa:theme`, compartilhado entre rotas da
  mesma origem. Valores invalidos sao tratados como preferencia ausente.
- Leitura e escrita protegidas contra falha; se indisponiveis, manter o
  controle funcional em memoria pelo restante da sessao.
- Nenhum acesso a `window` ou `localStorage` no servidor. O plugin
  `app/plugins/theme.client.ts` recupera a preferencia antes da montagem no SPA
  atual (`ssr: false`) e atualiza `data-nv-theme` por `useHead`. Caso SSR seja
  habilitado futuramente, recupera apos `app:mounted`, preservando a hidratacao
  inicial escura. Nao alterar a configuracao de SSR nesta change.
- Reutilizar a preferencia ao navegar e ao entrar/sair da conta. Nao apagar
  email, senha, erros ou scroll ao alternar a apresentacao.

A preferencia e global no renderer, nao sincronizada automaticamente entre
navegadores, dispositivos ou origens Web/Electron. Electron utiliza o mesmo
contrato visual quando ativado; nao adicionar IPC ou alterar seu runtime agora.

#### Aplicacao visual por adesao explicita

O plugin mantem `data-nv-theme` no documento, independente da montagem do layout.
As areas migradas usam `.nv-theme-scope`, com sobrescritas claras apenas nesse
escopo. O atributo global, sozinho, nao recolore componentes legados.
O anel de foco e recalculado nesse escopo para nao herdar cores computadas na
raiz escura; `color-scheme` tambem fica restrito a area migrada.

Nesta change, a adesao e somente do login e do shell deslogado. Nao aplicar
seletores amplos como `.light *`, nao trocar os aliases `--color-*` existentes
nem sobrescrever em massa cores literais de projetos, organizacoes ou editor.
Cada proxima tela recebe sua propria change, imagens e aprovacao.

Durante a transicao, uma tela legada pode continuar escura mesmo com a
preferencia global clara. A escolha permanece salva e volta a ser aplicada ao
retornar a uma area migrada. Nao anunciar essas telas como compativeis com o
claro antes de sua migracao e verificacao.

#### Controle existente e acessibilidade

O botao existente foi conectado ao estado compartilhado, com `type="button"`,
alvo de 44px, nome acessivel traduzido e foco de teclado preservado.
O icone indica a proxima acao: sol para ativar o claro, lua para ativar o escuro.
Click, Enter e Espaco usam a mesma alternancia, sem handlers duplicados.
Somente as chaves `common.theme.activateLight` e `common.theme.activateDark`
foram adicionadas em en/pt-BR; as mensagens do formulario foram preservadas.

O estado do controle representa a preferencia global; isso nao significa que
uma pagina legada tenha sido visualmente adaptada. Sua funcao e compartilhada,
mas a cobertura visual clara continua limitada as areas aprovadas.

#### Evolucao visual aprovada

O Design System 0.2 registra a variante clara aprovada, mantendo a identidade
dark como padrao inicial. A antiga restricao contra introduzir claro sem
autorizacao foi reconciliada com a aprovacao explicita desta evolucao.

O estudo agora registrado em `design/theme-palette-proposal.md` propoe valores
claros para fundos, superficies, campos, bordas, textos, placeholder, links,
estados semanticos, foco, sombras e autofill. Mantem o acento roxo/violeta,
o mesmo layout e os campos com borda de 1px e sombra de foco/erro de no
maximo 1px; no erro, sem brilho violeta.

As imagens candidatas incluem desktop, mobile, foco/erro, janela reduzida e
icones da proxima acao nos dois temas. O claro usa superficies brancas/cinza
frio e texto grafite; o gradiente primario e mantido com texto branco.
A evolucao oficial foi registrada antes de implementar a alternancia.
O script do componente `Login.vue` permaneceu intacto; suas mudancas de tema
sao CSS e heranca de cor da marca monocromatica GitHub. O layout recebeu
somente a integracao visual autorizada, sem mudar autenticacao ou navegacao.

## Risks / Trade-offs

- [CSS deslogado vazar para paginas autenticadas] -> Seletores/classes restritos
  ao ramo existente, com verificacao de transicao de autenticacao na fase futura.
- [Header crescer em zoom/largura extrema] -> Area de conteudo flexivel que usa
  a altura real do header; nao esconder controles para manter 50px.
- [Erro aumentar a altura] -> Card em fluxo e scroll local, sem altura fixa.
- [Fallback em organizacoes depender de centralizacao antiga] -> Incluir seu
  enquadramento visual na revisao, sem mudar rota ou condicao.
- [Imagem estatica nao reproduzir metricas finais de fonte] -> Usar Roboto
  configurada no produto e comparar depois no mesmo viewport; documentar fallback
  no renderizador de imagens sem instalar nova fonte.
- [Electron ainda inativo] -> Considerar dimensoes de renderer no desenho;
  registrar validacao nativa pendente e nao alterar shell/IPC/OAuth.
- [Testes adiados] -> Nenhuma afirmacao de conformidade funcional ou de
  responsividade da aplicacao; registrar os criterios para verificacao futura.
- [Cobertura clara ainda parcial] -> Identificar apenas login e shell deslogado
  como adaptados; a aprovacao do tema nao autoriza migrar as demais telas.
- [Tema vazar para paginas legadas] -> Aplicar variaveis claras apenas em
  areas com adesao explicita, verificando as paginas ainda nao migradas.
- [Armazenamento indisponivel ou valor invalido] -> Fallback escuro e estado
  em memoria, sem interromper o formulario ou a navegacao.
- [Preferencia recuperada somente no cliente] -> Avaliar possivel flash na
  inicializacao e consistencia de hidratacao; nao ocultar ou bloquear o login
  para disfarcar esse efeito nem afirmar ausencia de flash sem verificar.

## Migration Plan

1. Apresentar proposta, delta, design e imagens desta versao para aprovacao.
2. Aguardar aprovacao explicita e solicitacao de implementacao; revisar artefatos
   e imagens se forem pedidos ajustes.
3. Implementar somente as mudancas aprovadas, incluindo a infraestrutura
   visual de tema e o handler do controle, preservando os demais scripts
   e contratos inventariados.
4. Retomar as verificacoes na etapa apropriada, com permissao do usuario;
   registrar separadamente Web, Electron e qualquer limitacao do ambiente.
5. Comparar com as imagens aprovadas antes de propor outra tela ou finalizar.

Para a extensao de tema, paleta e imagens foram aprovadas, a referencia
permanente foi atualizada e a base global foi implementada com adesao somente
do login/shell deslogado. As demais telas ficam fora desta implementacao ate
suas etapas proprias. As tarefas de runtime continuam pendentes, sem serem
concluidas por verificacao estrutural ou por existencia de codigo.

Sem migracao de dados, nova dependencia ou mudanca de configuracao de runtime.
Uma reversao futura deve abranger somente estilos, bindings e infraestrutura
visual deste piloto, sem desfazer alteracoes concorrentes nem afetar dados,
sessao ou remover preferencias persistidas sem autorizacao.
