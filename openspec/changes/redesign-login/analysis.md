# Analise da tela e invariantes

Metodo: leitura de fontes. Nao foram executados testes, autenticacao, chamadas
de API ou runtime Electron. Os problemas abaixo sao inferidos do CSS e da
estrutura, nao resultados de reproducao funcional.

## Estrutura observada

- `app/components/Login.vue`: componente unico com formulario, mensagens,
  revelacao de senha, recuperacao e tres botoes de provedores.
- `app/pages/index.vue`: exibe projetos quando ha usuario e `Login` no `v-else`;
  o wrapper compartilha `h-screen` e background com a pagina autenticada.
- `app/layouts/default.vue`: rail fixo de 55px, header de 50px, drawer e main;
  as condicoes existentes distinguem usuario autenticado e deslogado.
- `app/pages/organizations.vue`: tambem contem um fallback `Login` no `v-else`.
  Nao remover nem mudar sua condicao, mesmo com o middleware protegendo a rota.
- `app/assets/css/main.css`: HTML com overflow oculto e Roboto global;
  aliases legados sao cinza e nao equivalem aos novos papeis `--nv-*`.
- `electron/main.js`: entrada comentada. O documento considera renderer,
  mas nao autoriza ativacao ou mudanca de integracao.

## Matriz de preservacao funcional

| Elemento | Contrato observado que deve permanecer |
| --- | --- |
| Email | Mesmo v-model, input email, placeholder e traducao |
| Senha | Mesmo v-model; tipo alternado pelo estado `hideField`; placeholder atual |
| Validacao | `useZodForm(loginSchema)`; email obrigatorio/valido, senha obrigatoria/minimo de 8; nao alterar schema nem mensagens |
| Blur/input | Mesmo blur valida o campo; input revalida quando ja existe erro |
| Submit | Mesmo submit prevent e `handleSubmit(submit)`; nao adicionar disabled, loading ou atalhos |
| Sucesso | Mesmo `signIn(email,password)` seguido de `reset()` |
| Falha de credenciais | Mesmo toast `auth.error.invalidCredentials`, tema e temporizacao |
| Revelar senha | Mesmo botao type button, alternancia, titulo e icone; nenhum envio |
| Recuperacao | `/app/auth/recovery`, `target="_blank"` |
| Provedores | Google, Microsoft e GitHub, mesma ordem e handlers; signInWithPopup permanece |
| Header Entrar | Removido por solicitacao posterior explicita; o submit Entrar do formulario permanece |
| Header Inscrever-se | Texto atual preservado; novo destino autorizado `https://4sllan.github.io/nevoa/`, `target="_blank"`, estilo ghost anterior de Entrar |
| Tema | Originalmente sem handler; alternancia global claro/escuro autorizada posteriormente, com persistencia local e aplicacao visual somente no login/shell deslogado nesta etapa |
| Rail | Mesmo logotipo, itens e estado desabilitado para usuario deslogado |
| Firebase/middleware | Mesmo estado e protecao de rotas; nao alterar sessao ou destino |
| Traducoes | Mesmo conteudo en e pt-BR; nenhum novo texto de produto |
| Toast | Sem redesenho global ou mudanca do plugin nesta tela-piloto |

## Problemas e melhorias propostas

| Evidencia estatica | Risco visual | Proposta localizada |
| --- | --- | --- |
| Login com top/left 50% e transform negativo | Conteudo acima da area alcancavel em pouca altura | Card em fluxo, centralizacao segura e scroll no container deslogado |
| Wrapper `h-screen` sob header | Exceder a altura util e esconder acoes | Limitar o viewport da area de login descontando o header, nao a altura do card |
| Rail fixo sobre main sem reserva no login | Centro deslocado ou sobreposicao em largura reduzida | Reservar 55px apenas na apresentacao deslogada |
| Placeholder `#6b7280` e foco `#8b28d6` | Contraste abaixo dos alvos documentados | Usar tokens de placeholder e foco do Design System |
| Cores e sombras locais repetidas | Inconsistencia e manutencao manual | Usar os tokens oficiais sem redefinir aliases legados |
| Botoes de 42px e alvo pequeno do olho | Area de toque compacta | Altura minima 44px e alvo 44x44px para revelar senha |
| Botoes do header com min-width 100px | Competicao por largura em mobile | Botoes deslogados com largura intrinseca, min-height 44px e padding adequado |
| Erro altera borda e sombra | Evitar mistura de estados e cores atras do campo | Borda vermelha; quando focado, sombra vermelha suave, sem violeta, conforme revisao do usuario |

## Limites de escopo

Nao modificar `nuxt.config.ts` nem suas restricoes atuais de zoom. Desktop zoom
deve ser verificado futuramente; pinch zoom mobile nao sera anunciado como
corrigido. Lacunas de associacao label/input, aria e foco programatico devem ser
documentadas para autorizacao especifica, nao corrigidas silenciosamente.

Nenhum novo loading, skeleton, desabilitacao de submit, autenticacao nativa,
tratamento de popup ou fechamento automatico esta proposto. A unica revisao
de navegacao autorizada e o destino externo de Inscrever-se no header,
acompanhado da remocao do Entrar duplicado; os demais fluxos permanecem.
O Design System permanente evoluiu para 0.2 somente apos aprovacao explicita
da paleta/imagens claras. A autorizacao da infraestrutura de tema nao altera
autenticacao, validacao ou os fluxos inventariados, nem migra automaticamente
as demais telas.

Revisao posterior autorizada pelo usuario: o anel duplo de foco dos campos foi
rejeitado durante a implementacao. O login volta a borda fina e sombra suave
originais, conforme `design.md`, sem alterar os indicadores de outros componentes.
A ressalva de contraste do foco legado continua documentada, sem alegar validacao.
