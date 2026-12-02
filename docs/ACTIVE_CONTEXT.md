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

- O redesign de São Paulo está na branch `develop`. O estado publicado acima é a referência da `main`.
- Manter `src/i18n/pt.ts`, `src/i18n/en.ts` e `src/data/portfolio.ts` sincronizados sob `Dictionary` estrito (`strict: true`, `noUncheckedIndexedAccess: true`).
- Após edições, rodar `npm run check` (`npm test`) e `npm run build`.
- Encerrar cada feature ou correção com commits locais atômicos, cada um com uma responsabilidade.

## São Paulo redesign

- Os oito SVGs originais entram inline, com máscaras, IDs e proporções preservados. Hero e títulos seguem livres de painel. Header, cards, FAQ e barra do rodapé compartilham blur de 3 px.
- O ATLAS usa cinco capturas WebP em modo claro (1440 × 900), carregadas por aba. O FAQ tem fallback em HTML e diálogo com transições para quem usa JavaScript. A seção de experiência traz contribuições visíveis e o CV.
- O sol da Hero alterna o tema e origina a revelação radial quando está visível. O scroll com roda usa Lenis (lerp 0,11), e o parallax usa timelines CSS. Ambos respeitam movimento reduzido.
- Os cards de compartilhamento são localizados para PT e EN. As imagens Open Graph usam 1200 × 630, e as de X/Twitter usam 1200 × 600.

## Validation and open items

- Build, check e test passaram. Chromium em PT/EN e ambos os temas: oito SVGs inline, zero IDs duplicados, axe sem violações. Conferidos 320 px, título a 200% e ausência de corte no parallax em ultrawide.
- Lighthouse local anterior ao diálogo: desktop 100/100/100/100, mobile 72/100/100/100. Performance mobile anterior: develop 78, HEAD 85. Sondagens anteriores: 98 com os SVGs ocultos, 75 sem parallax. Preservar os originais inline e medir em produção. npm audit (omit dev) reportou cinco avisos; a correção automática exige uma major do Astro.
