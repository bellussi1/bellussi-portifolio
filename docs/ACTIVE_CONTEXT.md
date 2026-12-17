# Portfólio · 17/12/2026

Branch de trabalho `redesign/sao-paulo-motion`. O Copan continua no hero. A Estação da Luz e a Ponte Estaiada usam projeção ortográfica de coordenadas 3D em SVG, com desenhos estáticos para navegação sem JavaScript ou com movimento reduzido.

- `src/lib/projection.ts` concentra o giro e a elevação da câmera.
- `src/scripts/station-model.ts` gira a Luz em até 50°, separa a fachada do galpão e eleva a cúpula e as folhas de vidro durante o percurso profissional. O trem continua associado às experiências.
- `src/scripts/bridge-model.ts` acompanha a rolagem nos dois sentidos e coordena a montagem inicial (antes em `closing.ts`). Scroll nativo sem `lenis`; animações leves ativas também no iPad (`>= 48rem`) e no mobile (`< 48rem`) quando `prefers-reduced-motion: no-preference`.
- A ponte fica fixa por 200svh a partir de 48em e 125svh em telas menores, se houver espaço e movimento permitido. O progresso usa a posição de .bridge-track.
- As pistas abrem em tempos diferentes, com guarda-corpos e faces laterais do mastro projetados em 3D. A ponte permanece aberta no rodapé e fecha ao subir, com mastro em X, duas pistas curvas e 144 estais de 1px (`vector-effect: non-scaling-stroke`). O copyright fica junto à assinatura.
- Em #work, WorkGrid.astro e work.ts usam sumário recolhível, barra de paginação fixa (superior e inferior) fora de `.edition` com passos numerados (1–3), páginas com giro 3D, gesto horizontal e setas. Sem JS, os três artigos ficam em sequência.
- Cada cargo permanece fixo por mais 38svh no desktop (14rem a 30rem) ou 16svh no layout compacto se couber na tela e houver movimento permitido. O fundo de `#experience` e `.rail-plan` usa máscara vertical suave nas extremidades.
- Em títulos h2 e h3 de duas linhas, heading-spacing.ts calcula 8px entre os limites visíveis das letras. Com mais linhas, prevalece o maior entrelinhamento necessário.
- Os fundos usam mapas do GeoSampa no ATLAS e na ponte. Créditos em MapCredit.astro. A malha ferroviária da Luz é esquemática. O hero mantém o Copan sem mapa de fundo.
- As cenas são interpretações visuais esquemáticas. As dimensões e estruturas internas não são levantamentos técnicos.

Testes das seções em `test/e2e/landmarks.spec.mjs`, `experience.spec.mjs` e `closing.spec.mjs`. Prévia local em `test-results/jornal.mp4`, fora do Git. Sem publicação desta alteração.
