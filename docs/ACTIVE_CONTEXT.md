# Active context

Handoff enxuto entre sessões (manter ≤ 4 KB). Revalidate with `git status` and `git log` before acting.
Histórico completo até 22/11/2026 arquivado verbatim em [`archive/ACTIVE_CONTEXT-2026-11-22.md`](archive/ACTIVE_CONTEXT-2026-11-22.md).

## Published state

- **Site:** `https://bellussi.dev` (V2 editorial, HTML/CSS/JS + Vite 8), Dark Mode e Português como padrão na primeira visita (`?lang=en` disponível).
- **Lighthouse (`2026-11-22`, v13.6.0):** Desktop `100/100/100/100`; Mobile `99/100/100/100` (`total-blocking-time` 140 ms).
- **Portfólio:** ATLAS v0.24.0 (01/12/2026), com 186 leituras, 2.232 capítulos, 110 itinerários, 1.510 registros, 4.339 relações e 2.016 fontes. Capturas `atlas-home.webp` e `atlas-reading.webp` atualizadas (sem foco em ideologia específica). Acervo USP em destaque (`~65 mil` visitas, `822 mil` visualizações, `37.197` livros / `187` editoras, `2.309` listas em PDF). Scroll suave com peso (`Lenis`, `lerp: 0.08`), seções `100svh`, bandas `#atlas` e `#work` adaptativas ao tema, marcas `+` nos cantos e texturas intercaladas (Cedar flow lines, Desert dot rows, Halftone).
- **Currículos ATS (1 página exata):** `cv/curriculo-pt.tex` e `cv/curriculo-en.tex` compilados com Tectonic e copiados em `public/curriculo-{pt,en}.pdf` (commit `3df32f4` em `origin/main`).
- **Repositório irmão:** `C:\Users\Bellussi\Documents\Workspace\Portifolio\github-profile-readme` (`bellussi1/bellussi1`, branch `main`).

## Working rules

- Trabalhar **sempre direto na branch `main`** (sem criar branches extras ou worktrees).
- Manter EN como fonte de verdade (`src/content/portfolio.js`) e PT sincronizado (`src/translations.js` + `portfolio.js`).
- Após edições, rodar `npm run prerender:sync`, `npm test` (`68/68`) e `npm run build`, preservando contraste e Lighthouse 100.

## Open items

- Modalidade de contato e disponibilidade seguem omitidas; altura do card ATLAS em 375 px (~1.035 px) por tamanho do texto.
