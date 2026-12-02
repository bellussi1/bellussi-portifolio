# Active context

Handoff enxuto entre sessões (manter ≤ 4 KB). Revalidate with `git status` and `git log` before acting.
Histórico completo até 22/11/2026 arquivado verbatim em [`archive/ACTIVE_CONTEXT-2026-11-22.md`](archive/ACTIVE_CONTEXT-2026-11-22.md).

## Published state

- **Site:** `https://bellussi.dev` (Astro 5 SSG + Tailwind CSS v4 + TypeScript estrito + Lenis), Dark Mode e Português como padrão (`/` em `pt-BR`, `/en/` em `en`, com `?lang=` redirecionando e toggle único PT/EN preservando `scrollY`).
- **Design & Motion:** DNA editorial V2 (`Zilla Slab` self-hosted, grid técnico), tokens perceptuais `oklch()`, Zero-FOUC no `<head>`, View Transitions API radial no toggle de tema, header Floating Dynamic Island sempre visível, texturas em camadas (`<feTurbulence>` + malha radial + ornamentos scroll-driven), cards `.spotlight-card` e respeito integral a `prefers-reduced-motion`.
- **SEO / GEO / AEO:** JSON-LD `@graph` (`WebSite`, `ProfilePage`, `Person`, `SoftwareApplication` para ATLAS e Acervo USP, `FAQPage` bilíngue), `public/llms.txt`, `public/robots.txt` liberando crawlers de busca e IA, e `public/sitemap.xml` com `hreflang`.
- **Portfólio:** ATLAS v0.24.0 (186 leituras, 2.232 capítulos, 110 itinerários, 1.510 registros, 4.339 relações, 2.016 fontes) e Acervo USP (`~65 mil` visitas, `822 mil` visualizações, `37.197` livros / `187` editoras, `2.309` listas em PDF).
- **Currículos ATS (1 página exata):** `cv/curriculo-pt.tex` e `cv/curriculo-en.tex` compilados em `public/curriculo-{pt,en}.pdf`.

## Working rules

- Trabalhar **sempre direto na branch `main`** (sem criar branches extras ou worktrees).
- Manter `src/i18n/pt.ts`, `src/i18n/en.ts` e `src/data/portfolio.ts` sincronizados sob `Dictionary` estrito (`strict: true`, `noUncheckedIndexedAccess: true`).
- Após edições, rodar `npm run check` (`npm test`) e `npm run build`.

## Open items

- Medir Lighthouse na nova arquitetura Astro SSG em produção e adicionar suíte enxuta de smoke/a11y/SEO sobre `dist/` se desejado.
