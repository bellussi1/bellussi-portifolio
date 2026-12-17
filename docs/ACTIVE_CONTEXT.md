# Portfólio · 17/12/2026

Branch de trabalho `perf/css-scroll-js-reduction`, a partir da `main` (`a6e05d7`). Sem push.

## Estado atual

- Cenas do Copan, Estação da Luz e Ponte Estaiada preservadas (3D em SVG, montagem da ponte, folheação 3D do WorkGrid, trem da Luz, cutaway da abordagem e fallback sem JS/`prefers-reduced-motion`).
- Progresso das cenas no herói e na abordagem migrado para CSS scroll-driven (`view()`, `scroll(root)`, timelines nomeadas e `@property --p`); o JS de scroll cuida apenas do modelo 3D da Luz, da ponte e do pós-processamento de páginas.
- `lenis` continua fora. `scenes.ts` usa `IntersectionObserver` (sem leitura de layout por frame), `client.ts` usa `<div popover>` nativo para o menu móvel e `heading-spacing.ts` foi simplificado.
- SVG grande do Copan, Luz, MASP, ponte e cutaway é gerado no build em `src/lib/*` e `src/data/atlas-masp.ts`. CSS estático dos componentes foi consolidado em utilitários Tailwind + `src/styles/global.css` em `@layer base`; tokens de tema usam `light-dark()`.
- Animações adicionais: parallax/zoom no ATLAS, deriva do plano ferroviário e traço do capítulo na Experiência, deriva do sol e brilho do rio na Ponte, pulso solar no herói e folheação 3D com sombra em 5 quadros.
- `public/curriculo-pt.pdf` e `public/curriculo-en.pdf` intactos. PT/EN e SEO/FAQ pré-renderizados preservados.

## Medições desta rodada

- `src/`: **4.891 linhas** (baseline do pedido 7.570; **-35,39%**; início do checkout 7.864).
- `dist/_astro/*.js`: **13.613 B brutos / 6.487 B gzip** (início do checkout 23.687 B / 10.053 B; baseline do pedido 43.700 B / 16.200 B — **-68,85% bruto / -59,96% gzip** contra o baseline com `lenis`).
- Scripts inline no HTML (Layout 3.584 B + abordagem 920 B + troca de idioma 147 B + bootstrap 1.414 B) estão fora de `dist/_astro`; somados aos chunks externos dão ~19,7 kB de JS de cliente.
- Perf de rolagem (1440×900, 360 quadros, 3 execuções, mediana): **0,255 ms/frame de ScriptDuration**, 3,56 ms/frame de TaskDuration total (estilo 1,00 ms + layout 0,15 ms + pintura/composição), **0 forced reflows** no tracing CDP.
- O piso de JS está nos modelos 3D e no estado de página: ponte 4.775 B + Luz 4.068 B + WorkGrid 4.251 B + projeção compartilhada 519 B + inline. Reduzir abaixo disso exigiria remover a projeção 3D, a folheação ou estado testado.

## Verificação

- `npm run format:check && npm run lint && npm run check && npm run build && npm run test:indexing` — verdes.
- Playwright: 73 testes (211 execuções em Chromium, Firefox e WebKit) — verdes.
- `node test/scroll-perf.mjs` mede rolagem e forced reflows via CDP.

## Notas

- As cenas seguem interpretações visuais esquemáticas, sem valor de levantamento técnico.
- Créditos dos mapas GeoSampa em `MapCredit.astro` e `CARTOGRAFIA.md`.
