# Login: imagens propostas para aprovacao

Versao 1.3, baseada no Design System 0.1. **Layout aprovado pelo usuario.**
Revisao solicitada durante a implementacao: foco dos campos fino e suave,
sem o anel duplo: borda de 1px e sombra de foco/erro reduzida para 1px.
As referencias de foco acompanham essa revisao.

**Extensao de tema 2.0: paleta e imagens aprovadas.** O usuario respondeu "ok"
a solicitacao explicita de aprovar a paleta, atualizar o Design System e
implementar a alternancia. As imagens continuam sendo ilustracoes documentais,
nao evidencias de funcionamento da aplicacao.

Estas imagens mostram o layout especifico proposto para o login existente,
nao um dashboard generico, screenshot do produto ou aplicativo Electron em
execucao. Sao renderizacoes documentais de [reference.html](reference.html).
O HTML nao e importado pelo Nuxt e nao implementa login, eventos ou chamadas.

## Proposta de tema claro/escuro

Paleta, impactos e proposta de evolucao da referencia permanente:
[theme-palette-proposal.md](theme-palette-proposal.md).
Nenhuma outra tela e migrada nesta proposta; a preferencia sera global,
mas a aplicacao visual continua tela por tela.

| Imagem candidata | Dimensoes | Estado proposto |
| --- | --- | --- |
| [Claro desktop](login-theme-light-desktop.png) | 1440x900 | Login e shell deslogado; lua indica ativar o escuro |
| [Claro mobile](login-theme-light-mobile.png) | 360x800 | Mesmo formulario e mesmos controles |
| [Claro mobile en](login-theme-light-mobile-en.png) | 360x800 | Textos ingleses existentes |
| [Claro com foco](login-theme-light-focus.png) | 1440x900 | Borda de 1px e sombra de foco de 1px |
| [Claro com erro](login-theme-light-errors-mobile.png) | 360x900 | Foco e borda vermelhos, sem violeta |
| [Claro janela: inicio](login-theme-light-window-top.png) | 800x600 | Inicio do conteudo rolavel |
| [Claro janela: final](login-theme-light-window-bottom.png) | 800x600 | Acesso ao ultimo provedor apos scroll |
| [Escuro: controle proposto](login-theme-dark-desktop.png) | 1440x900 | Sol indica ativar o claro |
| [Escuro mobile: controle proposto](login-theme-dark-mobile.png) | 360x800 | Mesmo controle em largura reduzida |

As novas imagens usam o prefixo `login-theme-` para nao substituir as referencias
anteriores do escuro. A selecao de tema no HTML e somente um parametro de desenho;
nao implementa alternancia ou persistencia da aplicacao.

## Imagens do layout escuro anterior

Todas as dimensoes sao da area interna em CSS px, com escala de captura 1.

| Imagem | Dimensoes | Ambiente / estado representado |
| --- | --- | --- |
| [Desktop](login-desktop.png) | 1440x900 | Web e renderer Electron amplo; formulario vazio |
| [Tablet](login-tablet.png) | 768x1024 | Web; mesma coluna unica |
| [Mobile pt-BR](login-mobile.png) | 360x800 | Web estreita, todos os controles preservados |
| [Mobile en](login-mobile-en.png) | 360x800 | Mesmos controles com os textos ingleses existentes |
| [Janela reduzida: inicio](login-electron-window-top.png) | 800x600 | Renderer Electron proposto; scroll no inicio |
| [Janela reduzida: final](login-electron-window-bottom.png) | 800x600 | Mesmo desenho apos scroll, ultimo provedor alcancavel |
| [Foco](login-focus.png) | 1440x900 | Borda fina e sombra suave no campo de email |
| [Erros e foco](login-errors-mobile.png) | 360x900 | Mensagens obrigatorias existentes; borda de erro e foco coexistem |
| [Hover do CTA](login-button-hover.png) | 1440x900 | Gradiente hover, sem mudar geometria |
| [Active do CTA](login-button-active.png) | 1440x900 | Pressionamento, sem scale ou deslocamento |

Os estados sao desenhados explicitamente no documento, nao produzidos por
autenticacao, validacao ou interacao com a aplicacao.

## O que esta sendo proposto

- Card, campos e botoes com tokens oficiais, contraste e espacamento consistentes.
- Card em fluxo, centralizado somente quando ha espaco; scroll em pouca altura.
- Rail mantido e reservado na largura util, sem sobreposicao.
- Header deslogado sem Entrar duplicado; Inscrever-se usa o mesmo estilo ghost
  do antigo Entrar e aponta para `https://4sllan.github.io/nevoa/` em nova aba,
  conforme revisao explicita do usuario.
- Alvos de 44px para botoes, link de recuperacao e controle de revelar senha.
- Foco dos campos com borda de 1px e sombra suave de apenas 1px, sem anel duplo;
  erro com mensagem textual, borda vermelha e foco vermelho suave, sem violeta.
- Mesmas acoes do formulario, provedores, textos e ordem de conteudo;
  apenas o header possui a revisao de acao/destino autorizada acima.

## Limites e rastreabilidade

- Referencia oficial: [Design System](../../../specs/design-system/spec.md).
- Escopo e decisoes: [design](../design.md).
- Contrato proposto: [login-presentation](../specs/login-presentation/spec.md).
- Preservacao funcional: [analysis](../analysis.md).
- Resultados e pendencias: [validation](../validation.md).
- Sem nova escolha de moldura, area de arraste, controles nativos ou integracao
  Electron. A imagem desktop vale tambem para seu renderer amplo.
- Roboto e a fonte alvo. O documento usa `Roboto, sans-serif`; quando ela nao
  estiver instalada no renderizador, a captura utiliza fallback. A futura
  implementacao utiliza a fonte ja configurada em `@nuxt/fonts`, sem dependencia nova.
- Fundo usa o gradiente ambiente oficial, nao a textura intensa do asset
  `background.png`; essa mudanca fica restrita ao login, nao a home autenticada.
- Autofill e revelacao de senha mantem o padrao de campos e a interacao atual;
  estas imagens nao demonstram acesso a dados ou senhas reais.
- Nao ha imagem de loading/disabled porque esses estados nao foram adicionados.
- As imagens anteriores da change do Design System eram estudos preliminares;
  os conjuntos desta change distinguem o layout escuro ja aprovado da nova
  extensao clara aprovada; verificacoes funcionais dos temas seguem pendentes.
- Testes da aplicacao continuam adiados. Validacao estrutural e ESLint estao
  registrados em `validation.md`; nao equivalem a verificacao funcional.
  Gerar PNGs desta ilustracao nao valida a aplicacao Web nem o runtime Electron.

## Regeneracao documental

Com Python 3 e o Chrome ja existente neste macOS:

```bash
python3 openspec/changes/redesign-login/design/render-reference.py
```

Para gerar somente as nove novas imagens de tema, preservando os PNGs anteriores:

```bash
python3 openspec/changes/redesign-login/design/render-reference.py --theme-proposal
```

O script le somente a ilustracao local e sobrescreve apenas seus PNGs gerados.
Nao inicia `pnpm dev`, nao acessa APIs e nao instala dependencias. Ele nao e um
teste de produto nem faz parte da build.
Para evitar a largura minima da janela headless no macOS, o desenho recebe
explicitamente a largura da prancheta. Isso dimensiona a ilustracao documental,
nao emula dispositivo e nao comprova a responsividade do produto.
