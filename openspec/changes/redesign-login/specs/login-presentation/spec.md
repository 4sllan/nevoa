# Spec Delta

## Purpose

Definir a apresentacao consistente e responsiva do login do Nevoa na Web e no
renderer Electron, incluindo o primeiro consumo de uma preferencia global de
tema com migracao gradual, preservando os fluxos de autenticacao existentes.

## ADDED Requirements

### Requirement: Identidade visual do login

O login SHALL seguir o Design System do Nevoa, com tema escuro como padrao
inicial, tipografia consistente, acento roxo/violeta e hierarquia clara.
No escuro, SHALL manter fundo dark e card grafite em camadas. A variante clara
SHALL corresponder a paleta e as imagens aprovadas para essa variante.

#### Scenario: Abrir o login em desktop

- **WHEN** o usuario nao autenticado acessa a tela inicial em 1440x900 CSS px
- **THEN** o formulario aparece em um card de largura limitada, centralizado
  na area disponivel abaixo do header e ao lado do rail
- **AND** o conteudo corresponde a imagem desktop aprovada desta change

### Requirement: Preferencia global de tema

O controle de tema do header SHALL alternar a preferencia visual global entre
escuro e claro. As areas ja migradas SHALL consumir a mesma escolha, sem
preferencias independentes por pagina. A alternancia SHALL NOT modificar
autenticacao, valores, validacoes, mensagens ou estado de negocio.

#### Scenario: Alternar tema no login

- **WHEN** o usuario aciona o controle de tema no login
- **THEN** login, header e rail deslogados alternam para a variante escolhida
- **AND** email, senha, erros existentes e posicao de rolagem sao preservados
- **AND** nao ha recarga, submit ou chamada de autenticacao

#### Scenario: Navegar entre areas migradas

- **WHEN** o usuario navega entre duas areas ja adaptadas aos temas
- **THEN** a mesma preferencia permanece selecionada
- **AND** a navegacao nao reinicializa o tema nem cria uma escolha por tela

### Requirement: Persistencia local da preferencia visual

A preferencia de tema SHALL ser preservada localmente no mesmo renderer/origem.
Sem valor valido salvo, SHALL iniciar no escuro. Se o armazenamento estiver
indisponivel, a alternancia SHALL continuar funcionando na sessao atual, sem
impedir login ou navegacao. A persistencia SHALL NOT sincronizar preferencias
com conta ou backend.

#### Scenario: Primeira abertura ou valor invalido

- **WHEN** nao existe preferencia salva ou seu valor nao e reconhecido
- **THEN** a preferencia inicial e escuro
- **AND** a tela de login continua disponivel normalmente

#### Scenario: Reabrir o renderer

- **WHEN** o usuario reabre a aplicacao na mesma origem com preferencia valida salva
- **THEN** o controle e as areas migradas recuperam essa preferencia
- **AND** autenticacao ou saida da conta nao sobrescreve a escolha visual

#### Scenario: Armazenamento local indisponivel

- **WHEN** ler ou gravar a preferencia local falha
- **THEN** o botao ainda permite alternar o tema em memoria
- **AND** nao aparece erro de autenticacao nem bloqueio do formulario por essa falha

### Requirement: Controle de tema identificavel

O botao SHALL ter nome acessivel traduzido e icone que indiquem a proxima
acao: sol para ativar o claro e lua para ativar o escuro. SHALL funcionar por
clique, Enter e Espaco, mantendo alvo minimo de 44px e foco visivel.

#### Scenario: Acionar o controle por teclado

- **WHEN** o usuario foca o controle e o aciona com Enter ou Espaco
- **THEN** a preferencia alterna uma unica vez, sem enviar o formulario
- **AND** icone e nome acessivel passam a indicar a proxima acao

### Requirement: Migracao de tema tela por tela

Nesta etapa, somente login e shell deslogado SHALL receber a variante clara.
As demais telas SHALL manter seu visual atual ate sua propria aprovacao.
A infraestrutura SHALL preservar a preferencia global mesmo ao visitar
uma area ainda nao migrada, sem recoloracao automatica de seus componentes.

#### Scenario: Sair do login claro para uma tela legada

- **WHEN** a preferencia e claro e o usuario navega para uma tela nao migrada
- **THEN** essa tela mantem suas cores e apresentacao atuais
- **AND** a preferencia global continua sendo claro
- **AND** ao retornar ao login, sua variante clara e recuperada

#### Scenario: Preparar a proxima tela

- **WHEN** uma nova tela e selecionada para migracao
- **THEN** ela recebe analise, change, imagens e aprovacao proprias
- **AND** a aprovacao do login nao autoriza migrar essa tela antecipadamente

### Requirement: Conteudo e acoes preservados

O login SHALL manter email, senha, revelar/ocultar senha, recuperacao, submit
e os tres provedores existentes, com os mesmos textos traduzidos, eventos,
validacoes, destinos e resultados. O rail SHALL preservar suas acoes
e condicoes de disponibilidade, sem adicionar novos comandos.

#### Scenario: Enviar credenciais validas

- **WHEN** o usuario envia credenciais que satisfazem as validacoes existentes
- **THEN** a mesma operacao de autenticacao e executada com os valores informados
- **AND** o tratamento de sucesso, reset e erro permanece inalterado

#### Scenario: Alternar visibilidade da senha

- **WHEN** o usuario aciona o controle existente de revelar ou ocultar senha
- **THEN** a apresentacao alterna mantendo o mesmo valor digitado
- **AND** o controle continua sem enviar o formulario

#### Scenario: Usar provedores e links

- **WHEN** o usuario aciona Google, Microsoft, GitHub ou recuperacao
- **THEN** permanece o mesmo provedor ou destino e a mesma forma de abertura
- **AND** o redesign nao adiciona redirecionamento, integracao ou navegacao

### Requirement: Header deslogado simplificado

O header deslogado SHALL manter o controle de tema e Inscrever-se com o visual
ghost anterior de Entrar. O link SHALL abrir `https://4sllan.github.io/nevoa/`
em nova aba. O header SHALL NOT exibir Entrar duplicado; o submit do formulario
SHALL permanecer inalterado.

#### Scenario: Acessar Inscrever-se pelo header

- **WHEN** o usuario aciona Inscrever-se no header deslogado
- **THEN** o site `https://4sllan.github.io/nevoa/` abre em nova aba
- **AND** o header nao possui um segundo botao Entrar
- **AND** o botao Entrar do formulario mantem o submit existente

### Requirement: Formulario acessivel em largura reduzida

O formulario SHALL adaptar espacamentos e quebras de texto sem remover controles
ou introduzir rolagem horizontal da pagina em larguras a partir de 360 CSS px.
O header SHALL manter as acoes visiveis sem sobrepor o rail ou o conteudo.

#### Scenario: Abrir em mobile

- **WHEN** o login e apresentado em 360x800 CSS px
- **THEN** card, campos, mensagens e acoes cabem na largura util ao lado do rail
- **AND** titulo e subtitulo podem quebrar, sem reticencias ou texto reduzido
- **AND** todos os provedores e links continuam alcancaveis

#### Scenario: Alternar idioma

- **WHEN** o login utiliza en ou pt-BR em largura reduzida
- **THEN** os textos existentes sao preservados e o layout admite seu crescimento
- **AND** nenhuma traducao ou tamanho de fonte e alterado para forcar encaixe

### Requirement: Formulario alcancavel em pouca altura

Quando o formulario nao couber verticalmente, a tela SHALL permitir rolagem da
area de conteudo, mantendo seu inicio e todas as acoes alcancaveis. O card SHALL
voltar a ficar centralizado quando houver altura suficiente.

#### Scenario: Janela reduzida

- **WHEN** a area interna disponivel mede 800x600 CSS px
- **THEN** o inicio do card fica abaixo do header, sem corte por centralizacao
- **AND** a rolagem permite alcancar o ultimo provedor e o final do card
- **AND** nenhum controle e diminuido ou ocultado para eliminar a rolagem

#### Scenario: Mensagens aumentam a altura

- **WHEN** as validacoes existentes exibem mensagens abaixo dos campos
- **THEN** o card cresce sem sobrepor campos, recuperacao, submit ou provedores
- **AND** a area de rolagem acompanha o conteudo adicional

### Requirement: Contorno fino dos campos

Os campos de email e senha SHALL manter borda de 1 CSS px em normal, hover,
foco e erro, sem engrossar por estado. A sombra externa de foco SHALL ter
espalhamento maximo de 1 CSS px, sem separacao ou anel duplo. No erro, borda
e sombra SHALL usar vermelho, sem violeta por tras, inclusive no autofill.

#### Scenario: Focar campo normal ou invalido

- **WHEN** um campo recebe foco, com ou sem erro de validacao
- **THEN** sua borda permanece com 1 CSS px e a sombra suave nao excede 1 CSS px
- **AND** o campo invalido usa vermelho, sem mistura com o foco violeta
- **AND** medidas, eventos, valores e mensagens do formulario nao mudam

### Requirement: Estados visuais legiveis

Os controles SHALL apresentar limites legiveis, placeholder com contraste,
foco visivel e estados de hover, active e erro coerentes com o Design System.
O foco SHALL continuar distinguivel quando um campo possui erro. O redesign
SHALL NOT introduzir novo loading, disabled ou bloqueio de acao.

#### Scenario: Focar campo ou acao

- **WHEN** um controle recebe foco pelo mecanismo de interacao ja existente
- **THEN** seu indicador de foco fica visivel, sem corte pelo card ou viewport
- **AND** a ordem de tabulacao e os eventos do formulario nao mudam

#### Scenario: Exibir erro de campo

- **WHEN** uma validacao existente identifica email ou senha invalidos
- **THEN** o campo mostra borda de erro e a mesma mensagem textual atual
- **AND** foco e erro sao identificaveis simultaneamente

#### Scenario: Hover e pressionamento

- **WHEN** o usuario passa o ponteiro ou pressiona um botao existente
- **THEN** cor, borda ou sombra evidenciam o estado sem deslocar o layout
- **AND** o estado visual nao cria atraso, bloqueio ou nova operacao

### Requirement: Continuidade entre Web e Electron

O login SHALL compartilhar identidade e componentes entre Web e renderer
Electron, adaptando-se a area interna da janela e ao redimensionamento.
Esta mudanca SHALL preservar a moldura e as integracoes existentes, sem
adicionar controles de janela, regioes de arraste ou fluxo de autenticacao.

#### Scenario: Redimensionar janela Electron

- **WHEN** o renderer e redimensionado entre janela reduzida e area ampla
- **THEN** o formulario segue os mesmos criterios de largura, altura e scroll
  definidos para a Web
- **AND** a janela nao exige um tamanho fixo para acessar todas as acoes

### Requirement: Isolamento do escopo nao autenticado

A nova apresentacao SHALL ser limitada ao login e ao enquadramento deslogado.
As paginas autenticadas, o drawer, o redimensionamento da sidebar e os fluxos
de negocio SHALL permanecer sem alteracao. A unica extensao compartilhada
e o controle e a preferencia de tema: isso SHALL NOT aplicar a variante clara
ao conteudo de telas ainda nao migradas.

#### Scenario: Autenticar e entrar no sistema

- **WHEN** o estado de autenticacao deixa de exibir o login
- **THEN** a tela autenticada mantem seu layout, navegacao e estilos anteriores
- **AND** estilos de scroll, padding e superficies exclusivos do login nao vazam
  para projetos, organizacoes ou editor de requests
