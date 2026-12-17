# Portfólio · 17/12/2026

Branch de trabalho `redesign/sao-paulo-motion`. O Copan continua no hero. A Estação da Luz e a Ponte Estaiada usam projeção ortográfica de coordenadas 3D em SVG, com desenhos estáticos para navegação sem JavaScript ou com movimento reduzido.

- `src/lib/projection.ts` concentra o giro e a elevação da câmera.
- `src/scripts/station-model.ts` gira a Luz em até 50°, separa a fachada do galpão e eleva a cúpula e as folhas de vidro durante o percurso profissional. O trem continua associado às experiências.
- `src/lib/bridge.ts` projeta tabuleiros e estais nas mesmas curvas, com giro de até 39° e abertura das pistas, treliças e vigas em etapas. `src/scripts/bridge-model.ts` acompanha a rolagem nos dois sentidos. A montagem inicial em `closing.ts` ocorre uma vez.
- As cenas são interpretações visuais esquemáticas. As dimensões e estruturas internas não são levantamentos técnicos.

Testes das seções em `test/e2e/landmarks.spec.mjs`, `experience.spec.mjs` e `closing.spec.mjs`. Prévia local em `test-results/luz-estaiada-camadas.mp4`, fora do Git. Sem publicação desta alteração.
