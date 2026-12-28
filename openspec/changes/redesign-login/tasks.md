# Tasks

Layout e escopo aprovados explicitamente pelo usuario nesta conversa com
"aprovado", em resposta a solicitacao de aprovacao para implementar o login.
Implementacao autorizada somente para o desenho desta change.
Testes e verificacoes de produto estao adiados nesta fase, nao concluidos.
Validacao estrutural dos artefatos executada: `pnpm spec:check`, 15 aprovados
e 0 falhas. Isso nao conclui testes funcionais nem as tarefas de produto abaixo.
Extensao confirmada posteriormente: preferencia de tema global, com migracao
visual tela por tela, iniciando pelo login. O usuario respondeu "ok" a aprovacao
da paleta/imagens claras, da evolucao do Design System e da implementacao.
Codigo das tarefas 4.3 a 4.5 aplicado; verificacoes de runtime seguem em 4.6.
ESLint dos arquivos TS/Vue alterados passou, sem `--fix`; isso nao conclui
a tarefa 3.1 inteira, pois `pnpm test` continua adiado.

## 1. Tokens e apresentacao do componente

- [x] 1.1 Declarar os tokens oficiais necessarios ao piloto sem redefinir aliases legados; verificar por diff que `--color-primary`, fontes globais e estilos das telas autenticadas permanecem iguais.
- [ ] 1.2 Aplicar o layout aprovado em `Login.vue`, incluindo card, campos, botoes e alvo do controle de senha; verificar correspondencia com desktop/mobile e integridade do script, v-models, eventos, type e textos da matriz em `analysis.md`.
- [x] 1.3 Aplicar foco, erro, hover, active e autofill documentados; verificar futuramente os cenarios de "Estados visuais legiveis", incluindo foco simultaneo ao erro, sem adicionar loading ou disabled.

## 2. Enquadramento deslogado e responsividade

- [ ] 2.1 Ajustar apenas as classes/estilos deslogados de `default.vue` e `index.vue` para reservar rail, altura real do header e scroll do login; verificar comparacao visual em 1440x900, 768x1024 e 360x800, sem overflow horizontal.
- [x] 2.2 Adequar o enquadramento do fallback `Login` em organizacoes somente se necessario; verificar diff limitado ao ramo visual `v-else`, sem alterar condicao, middleware ou pagina autenticada.
- [ ] 2.3 Verificar o cenario "Janela reduzida" em 800x600 e crescimento de erros en/pt-BR; registrar acesso ao inicio e ao fim do card por scroll, sem corte de foco ou acoes.

## 3. Integracao e registro de resultados

- [ ] 3.1 Quando o usuario autorizar a etapa de testes, executar verificacoes proporcionais: `pnpm spec:check`, `pnpm exec eslint` nos arquivos de producao modificados e `pnpm test`; registrar comandos, resultados e eventuais limitacoes, sem usar `pnpm lint` com fix.
- [ ] 3.2 Conferir no ambiente Web os cenarios de preservacao de submit/Enter, validacoes, revelar senha, provedores, links, toast e transicao para paginas autenticadas; usar conta de teste autorizada e registrar qualquer verificacao nao realizada sem acionar operacoes reais por suposicao.
- [ ] 3.3 Quando houver Electron ativado, comparar renderer maximizado, 1024x768 e 800x600, resize e escala; registrar evidencia nativa separada da Web, mantendo a tarefa pendente enquanto o runtime nao estiver disponivel.
- [ ] 3.4 Comparar o resultado com as imagens aprovadas e documentar diferencas, preservacao das demais telas e pendencias; obter nova aprovacao para qualquer divergencia visual relevante antes de concluir o piloto.

## 4. Tema global e primeiro consumo no login

A variante clara foi apresentada e aprovada separadamente. Checkboxes de
implementacao nao significam que as verificacoes futuras de runtime ocorreram.

- [x] 4.1 Propor a evolucao do Design System para claro/escuro, com tokens claros, impactos e imagens desktop/mobile e foco/erro do login, incluindo os icones de proxima acao nos dois temas; verificar que os materiais estao identificados como proposta, preservam borda de 1px e sombra maxima de 1px e nao migraram outras telas.
- [x] 4.2 Obter aprovacao explicita da paleta/imagens claras e atualizar a referencia permanente somente apos autorizacao; verificar o registro da aprovacao e a coerencia entre Design System, delta, design e imagens antes de codigo de tema.
- [x] 4.3 Implementar preferencia visual compartilhada dark/light em TypeScript, inicializacao segura no cliente e persistencia local nevoa:theme, com escuro como fallback; verificar futuramente primeira abertura, valor invalido, falha de armazenamento e reabertura, sem API ou alteracao da sessao.
- [x] 4.4 Conectar o botao de tema existente a preferencia global, com icones da proxima acao e nomes acessiveis traduzidos; verificar futuramente clique, Enter e Espaco, ausencia de submit/recarga e preservacao dos valores e erros do formulario.
- [x] 4.5 Aplicar tokens claros somente ao login e ao shell deslogado por adesao explicita, consumindo a mesma preferencia global; verificar futuramente correspondencia com imagens aprovadas, foco/erro/autofill e ausencia de recoloracao das paginas legadas.
- [ ] 4.6 Verificar, quando a etapa de testes for autorizada, navegacao com preferencia salva, entrada/saida da conta, hidratacao e recuperacao do tema ao voltar de pagina legada; registrar separadamente o que foi executado na Web e o que depende do Electron.

## Workflow follow-up

- Codigo das tarefas 1.2 e 2.1 aplicado; checkboxes mantidos pendentes porque
  incluem comparacao visual em execucao, ainda adiada pelo usuario.
- A revisao solicitada do foco dos campos foi aplicada: borda de 1px e sombra
  suave limitada a 1px, sem anel duplo, inclusive no autofill. No erro, somente
  vermelho. Medidas registradas no requisito "Contorno fino dos campos".
- Revisao do header autorizada posteriormente: remover Entrar duplicado e
  apresentar Inscrever-se como ghost, com destino `https://4sllan.github.io/nevoa/`
  em nova aba. O submit do formulario e as outras acoes nao mudam.
- Apresentar proposta, delta, design, matriz de preservacao e imagens para
  aprovacao explicita antes de iniciar as tarefas.
- Revisar especificacao e imagens se houver pedido de ajuste.
- A extensao clara foi aprovada e implementada somente no login/shell deslogado,
  sem ligar silenciosamente um tema claro em todo o produto. A proposta
  ja esta em `design/theme-palette-proposal.md`, com nove imagens `login-theme-*`;
  aprovada permanece como referencia; falta verificacao funcional, nao aprovacao
  da paleta nem geracao das imagens.
- Cada tela posterior recebe sua propria change e aprovacao, reutilizando
  a infraestrutura global de tema sem criar uma preferencia por pagina.
- A ativacao do Electron e qualquer mudanca funcional exigem autorizacao
  separada; nao reparar runtime ou OAuth para concluir uma tarefa visual.
- Arquivar/sincronizar somente quando a implementacao e o estado real de
  verificacao estiverem reconciliados; artefatos prontos nao significam aceite.
