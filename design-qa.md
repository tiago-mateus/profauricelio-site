# Design QA

## Referência

- Fonte visual e funcional: `https://profauricelio.tiagomateus.chatgpt.site`
- Implementação validada: build Vite servido localmente em modo de produção.
- Páginas comparadas: `/` e `/meuscandidatos/`.

## Verificações concluídas

- Composição, hierarquia, conteúdo, paleta, tipografia, espaçamentos, cards, selo e botões preservados.
- Altura total das duas páginas coincide com a referência no viewport desktop de 1363 × 936.
- Nenhum overflow horizontal da aplicação no viewport desktop.
- Imagem principal carregada em WebP responsivo, com dimensões explícitas e prioridade alta.
- Imagens Open Graph validadas como JPEG 8-bit de 1200 × 630.
- Links e controles renderizados com elementos semânticos e foco visível.
- Console da aplicação sem erros; as únicas mensagens observadas vieram da extensão interna do navegador de teste.
- Regras responsivas mantidas da fonte e revisadas nos breakpoints de 880 px e 520 px, cobrindo as larguras solicitadas.
- `prefers-reduced-motion` respeitado.

## Limitações da auditoria

- O navegador remoto disponível não expôs redimensionamento programático de viewport; a equivalência mobile foi validada pela preservação das regras responsivas da fonte e por inspeção do CSS.
- Lighthouse não estava disponível no ambiente, portanto nenhuma pontuação foi estimada ou declarada.

Final result: passed

## Extensão: central de links e páginas temáticas

- Build de produção concluído com `npm run build`; detector da revisão sem achados e parecer final `SHIP`.
- Verificação no navegador em larguras de 1366, 390 e 320 px: seis destinos acessíveis com HTTP 200, um `h1` por página, foto carregada, sem overflow horizontal e sem erros do navegador. O teclado alcança o primeiro link.
- Rotas existentes `/` e `/meuscandidatos` também verificadas.
- Identidade preservada a partir de `src/styles/global.css`: azul profundo `#123e52`, papel `#f4f0e6`, dourado `#d49a45`, títulos em Georgia e corpo em Trebuchet MS.
- Os textos novos são introdutórios; não representam pesquisas fornecidas ou assinadas pelo professor. A história cita o IBGE e o contato utiliza o Instagram existente.

Esta verificação complementa a auditoria anterior; as limitações acima descrevem aquela execução.
