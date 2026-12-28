# app-downloads Specification

## Purpose

Garantir que todo artefato de download oferecido pelo site venha das releases
publicas de `github.com/4sllan/nevoa`, onde os binarios do aplicativo Electron
privado sao publicados, com deteccao de plataforma e fallbacks.

## Requirements

### Requirement: Origem unica das releases

O site SHALL buscar a release mais recente e seus artefatos exclusivamente do
repositorio `4sllan/nevoa` via API publica do GitHub, e SHALL NOT consultar
`4sllan/Prosa` ou outro repositorio para downloads.

#### Scenario: Consultar release mais recente

- **WHEN** um componente de download carrega os artefatos
- **THEN** a requisicao usa `api.github.com/repos/4sllan/nevoa/releases/latest`
- **AND** nenhuma chamada e feita ao repositorio do Prosa

### Requirement: Download por plataforma

O site SHALL detectar a plataforma do visitante (macOS, Windows, Linux) e
oferecer o artefato correspondente (`.dmg`/zip mac, `.exe`/`.msi`, AppImage/
`.deb`/`.rpm`), mantendo fallback para a pagina de releases quando a deteccao
ou a API falhar.

#### Scenario: Visitante no macOS

- **WHEN** um visitante em macOS abre a pagina inicial ou a pagina de download
- **THEN** o botao principal aponta para o asset `.dmg` (ou zip mac) da
  release mais recente do Nevoa

#### Scenario: Plataforma indetectavel ou API indisponivel

- **WHEN** a plataforma nao e reconhecida ou a API do GitHub falha
- **THEN** o botao leva para `github.com/4sllan/nevoa/releases/latest` ou a
  pagina local de releases
- **AND** nenhum erro visivel interrompe a navegacao

### Requirement: Pagina de download com todos os artefatos

A pagina de download SHALL listar os artefatos da release mais recente do
Nevoa por plataforma, exibindo tag, nome e tamanho do arquivo, com link para o
historico de releases.

#### Scenario: Listar artefatos disponiveis

- **WHEN** a release mais recente possui assets para as tres plataformas
- **THEN** a pagina exibe um card por plataforma com botao de download para
  o artefato em `4sllan/nevoa`
- **AND** a tag da release e exibida como versao atual

#### Scenario: Falha ao listar artefatos

- **WHEN** a API do GitHub nao retorna a release
- **THEN** a pagina oferece link direto para `github.com/4sllan/nevoa/releases`
- **AND** o link do historico de versoes continua funcionando
