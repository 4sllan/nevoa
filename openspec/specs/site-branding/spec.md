# site-branding Specification

## Purpose

Definir a identidade publica do site do Nevoa — nome, logotipo, conteudo da
pagina inicial, metadados de SEO e links de marca — substituindo integralmente
a identidade do Prosa herdada da copia do projeto.

## Requirements

### Requirement: Identidade Nevoa em toda a superficie do site

O site SHALL apresentar "Nevoa" como nome do produto em header, footer,
titulos, metadados de SEO, favicon e conteudo, e SHALL NOT exibir a marca
"Prosa" em nenhuma area visivel ou metadado publico.

#### Scenario: Carregar a pagina inicial

- **WHEN** o visitante abre a pagina inicial
- **THEN** o header exibe o logotipo do Nevoa e a aba do navegador mostra
  titulo e descricao do Nevoa
- **AND** nenhum texto, imagem ou metadado visivel menciona Prosa

#### Scenario: Alternar idioma

- **WHEN** o visitante alterna entre pt, en e es
- **THEN** todas as marcas, titulos e descricoes permanecem Nevoa em cada
  locale
- **AND** nenhum locale exibe textos herdados do Prosa

### Requirement: Logotipo e favicon do Nevoa

O site SHALL servir um logotipo do Nevoa em `public/` usado pelo header e um
favicon proprio, derivados da identidade visual do nevoa-app (violeta sobre
grafite), em vez dos assets do Prosa.

#### Scenario: Inspecionar assets de marca

- **WHEN** o site e publicado
- **THEN** `public/` contem o logotipo e favicon do Nevoa e nenhum asset do
  Prosa permanece referenciado
- **AND** o header renderiza o logotipo nos temas claro e escuro quando
  houver variante

### Requirement: Conteudo da pagina inicial sobre o Nevoa

A pagina inicial SHALL descrever o Nevoa como plataforma de desenvolvimento e
teste de APIs, com hero, secoes de recursos e cards condizentes com o produto,
e SHALL incluir uma arte de hero gerada para o Nevoa no lugar da arte de chat
do Prosa.

#### Scenario: Ler o hero

- **WHEN** o visitante abre a pagina inicial
- **THEN** titulo, descricao e arte do hero comunicam o Nevoa e seu
  proposito de cliente/plataforma de APIs
- **AND** nenhum elemento visual remete a chat ou mensageria do Prosa

#### Scenario: Ler secoes de recursos

- **WHEN** o visitante rola a pagina
- **THEN** features e cards descrevem capacidades do Nevoa (requests,
  ambientes, organizacao de fluxos de API)
- **AND** links internos levam a paginas existentes do site

### Requirement: Links de marca apontando para o Nevoa

Todos os links de marca (GitHub, releases, issues, sponsor) SHALL apontar para
o repositorio publico `github.com/4sllan/nevoa` e SHALL NOT apontar para
`4sllan/Prosa`.

#### Scenario: Seguir links do header e footer

- **WHEN** o visitante aciona os icones de GitHub no header ou footer, ou os
  links de star/issue/sponsor na pagina de releases
- **THEN** o destino e o repositorio `4sllan/nevoa` ou a pagina de sponsor
  do autor
- **AND** nenhum link leva ao repositorio do Prosa
