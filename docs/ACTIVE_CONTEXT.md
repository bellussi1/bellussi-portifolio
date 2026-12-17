# Portfólio · 17/12/2026

Branch de trabalho `redesign/sao-paulo-motion`. O Copan continua no hero. A Estação da Luz e a Ponte Estaiada usam projeção ortográfica de coordenadas 3D em SVG, com desenhos estáticos para navegação sem JavaScript ou com movimento reduzido.

- `src/lib/projection.ts` concentra o giro e a elevação da câmera.
- `src/scripts/station-model.ts` abre a cobertura e a cúpula da Luz durante o percurso profissional. O trem continua associado às experiências.
- `src/lib/bridge.ts` calcula tabuleiros e estais a partir das mesmas curvas. `src/scripts/bridge-model.ts` acompanha a rolagem nos dois sentidos. A montagem inicial em `closing.ts` ocorre uma vez.
- As cenas são interpretações visuais esquemáticas. As dimensões e estruturas internas não são levantamentos técnicos.

Testes das seções em `test/e2e/landmarks.spec.mjs`, `experience.spec.mjs` e `closing.spec.mjs`. Prévia local em `test-results/luz-estaiada.mp4`, fora do Git. Sem publicação desta alteração.
