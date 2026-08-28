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
