# OpenSpec no projeto

Este diretório guarda o fluxo de Spec-Driven Development do projeto, com o OpenSpec oficial instalado como dependência de desenvolvimento.

- `specs/` — como o sistema se comporta hoje.
- `changes/` — uma mudança planejada por diretório, normalmente com proposta, especificações delta, design e tarefas.
- `changes/archive/` — mudanças concluídas e arquivadas.
- `config.yaml` — schema do projeto, idioma e escopo local das skills.

## Fluxo no Devin

Use as skills do projeto nesta ordem:

```text
/openspec-explore quero investigar uma melhoria
/openspec-propose descreva a mudança desejada
/openspec-apply-change nome-da-mudanca
/openspec-archive-change nome-da-mudanca
```

Também há skills locais para revisar uma mudança existente (`openspec-update-change`) e sincronizar specs sem arquivar (`openspec-sync-specs`). Se comandos em slash não aparecerem no chat, reinicie o IDE para recarregar as skills e invoque a skill pelo nome.

Revise a proposta antes de solicitar a implementação. A existência de artefatos de planejamento não autoriza implementação automática.

## Fluxo no terminal

```bash
pnpm exec openspec list             # mudanças em andamento
pnpm exec openspec list --specs     # specs ativas
pnpm exec openspec status --all     # progresso dos artefatos
pnpm exec openspec show <nome>      # lê uma mudança ou spec
pnpm exec openspec validate --all   # valida mudanças e specs
pnpm exec openspec doctor           # diagnóstico do projeto OpenSpec
pnpm exec openspec update           # atualiza arquivos gerados pelas skills
```

Após atualizar `@fission-ai/openspec`, rode `pnpm exec openspec update` para atualizar as instruções geradas. O `openspec/config.yaml` deve ser versionado para compartilhar esta configuração com a equipe.
