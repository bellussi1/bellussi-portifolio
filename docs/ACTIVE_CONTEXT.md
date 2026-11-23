# Active context

Handoff enxuto entre sessões (manter ≤ 4 KB). Revalidate with `git status` and `git log` before acting.
Histórico completo até 22/11/2026 arquivado verbatim em [`archive/ACTIVE_CONTEXT-2026-11-22.md`](archive/ACTIVE_CONTEXT-2026-11-22.md).

## Published state

- **Site:** `https://bellussi.dev` (V2 editorial, HTML/CSS/JS + Vite 8), inglês como padrão e português em `?lang=pt`.
- **Lighthouse (`2026-11-22`, v13.6.0):** Desktop `100/100/100/100`; Mobile `99/100/100/100` (`total-blocking-time` 140 ms).
- **ATLAS sync atual no portfólio/currículo:** `v0.8.0` (`1.318` entidades, `12.146` afirmações, `1.482` fontes, `3.125` relações tipadas, `14` leituras, `21` itinerários, `1.413` rotas prerenderizadas, `1.078` imagens R2, interface PT-BR/EN e `readingPackages`; commit `c2486df` em `origin/main`). *(Produção em `https://atlas.bellussi.dev` já está em `v0.9.0` com `3.138` relações.)*
- **Currículos ATS (1 página exata):** `cv/curriculo-pt.tex` e `cv/curriculo-en.tex` compilados com Tectonic e copiados em `public/curriculo-{pt,en}.pdf` (commit `3df32f4` em `origin/main`).
- **Repositório irmão:** `C:\Users\Bellussi\Documents\Workspace\Portifolio\github-profile-readme` (`bellussi1/bellussi1`, branch `main`).

## Working rules

- Trabalhar **sempre direto na branch `main`** (sem criar branches extras ou worktrees).
- Manter EN como fonte de verdade (`src/content/portfolio.js`) e PT sincronizado (`src/translations.js` + `portfolio.js`).
- Após edições, rodar `npm run prerender:sync`, `npm test` (`68/68`) e `npm run build`, preservando contraste e Lighthouse 100.

## Open items

- Decidir se mantém `lenis` / `src/utils/smooth-scroll.js` conectado ou poda utilitários não usados.
- Modalidade de contato e disponibilidade seguem omitidas; altura do card ATLAS em 375 px (~1.035 px) por tamanho do texto.
