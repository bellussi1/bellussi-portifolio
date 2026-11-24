# Enzo Bellussi — Portfolio

Personal site of **Enzo Bellussi**, a software engineer based in São Paulo, Brazil. An editorial, English-first portfolio with a full Portuguese version, product case studies and ATS-oriented resumes.

**Live:** [bellussi.dev](https://bellussi.dev) · **LinkedIn:** [in/enzo-bellussi](https://www.linkedin.com/in/enzo-bellussi/) · **GitHub:** [bellussi1](https://github.com/bellussi1)

![Portfolio preview](public/og-image.png)

## What is here

- **Editorial V2 design** — Zilla Slab typography, a technical index grid, inline rules and a dark/light theme.
- **ATLAS case study** — the flagship, first section after the hero: an open-source encyclopedia on a typed knowledge graph (v0.16.0: 1,337 entities, 12,146 claims with citations, 1,658 sources, 3,442 typed relations, 14 continuous readings, 23 itineraries, bilingual PT-BR/EN interface), told as problem, epistemic model, architecture, AI guardrails, quality and limits.
- **Other work** — a compact ledger: KOReader Ecosystem, Black Market, Deploy Preflight, Compose Doctor, Local Webhook Recorder, Dalibre, Dalibre Plugins and Scriptorium.
- **Experience and approach** — enterprise work at MarketData and Banco do Brasil, plus the engineering principles behind the interface.
- **Bilingual** — English is the default; Portuguese is available through the language switch and `?lang=pt`.
- **Resumes** — ATS-oriented LaTeX resumes in English and Portuguese, linked from the hero, contact section and footer.

## Lighthouse

Final production audit:

| Category | Desktop | Mobile |
| --- | --- | --- |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |

The production audit reaches 100 in all four categories on mobile and desktop. Mobile performance is sensitive to host CPU contention; the layout work is the main cost, while JavaScript execution stays small and non-blocking.

Choices behind the result:

- No UI framework; `lenis` is the only declared runtime dependency in `package.json` (`src/utils/smooth-scroll.js` configures `syncTouch: false` and `respectReducedMotion: true`, while `src/main.js` keeps native scrolling active).
- Self-hosted, subsetted Zilla Slab fonts with preload; no third-party font requests.
- AVIF/WebP assets, responsive sizes and explicit dimensions.
- Smooth-scroll, parallax, cursor effects and reveal/observer motion are not required for the layout. The page keeps native scrolling and CSS transitions; touch devices skip decorative entrance animations.
- Static English content is pre-rendered in `index.html`, so the first paint does not depend on JavaScript.
- Below-the-fold sections use `content-visibility` where supported to keep the first layout smaller.
- Semantic HTML, visible focus states, keyboard-friendly navigation, skip link and WCAG-minded contrast.
- English-first metadata, canonical URL, hreflang alternates, Open Graph, Twitter cards, JSON-LD and sitemap.

## Stack

- **HTML, CSS and modern JavaScript** — no UI framework (`lenis` is the only runtime dependency in `package.json`).
- **Vite** for development and production builds.
- **Node.js 24** and the committed lockfile.
- **Vercel** for hosting.

## Development

```sh
npm ci
npm run dev
```

Validate and preview the production build:

```sh
npm test
npm run build
npm run preview
```

## Structure

```text
index.html                    English content, metadata, page structure and pre-rendered sections
src/main.js                   Language, theme, navigation, scroll progress and contact copy
src/content/portfolio.js      Bilingual experience, product and open-source facts
src/content/render-portfolio.js  Server-safe HTML renderers for the INDEX and FIELD layouts
src/translations.js           Portuguese copy and UI strings
src/utils/page-metadata.js    Language-aware title, description and social metadata
styles/style.css              Base tokens, layout, components and responsive rules
styles/concepts/index-atmosphere.css  INDEX grid, typography, spacing and editorial composition
styles/concepts/pixel-index.css       Hero ornaments, grain and cursor details
styles/variants/zilla.css     Local Zilla Slab font faces
public/fonts/                 Self-hosted font subsets and OFL licenses
public/images/                Product screenshots and pre-rendered project previews
cv/                           LaTeX sources and compiled ATS-oriented resumes
test/                         Rendering, SEO, language, theme and content regression tests
```

## Updating content

1. Edit bilingual facts in `src/content/portfolio.js`.
2. Edit English static copy in `index.html` and the matching Portuguese keys in `src/translations.js`.
3. Run `npm run prerender:sync` after changing `portfolio.js`. It rewrites the three `data-portfolio-content` containers in `index.html`; `npm test` fails if they drift.
4. Replace screenshots in `public/`, keeping the paths and alt text in `portfolio.js`.
5. Update the ATLAS numbers only from the published content release (the ATLAS repo's `content/content-pointer.json`). The epistemic breakdown must add up to the claims total; a test checks it.
6. Rebuild the resumes from `cv/curriculo-en.tex` and `cv/curriculo-pt.tex`, then copy the PDFs to `public/`.
7. Run `npm test` and `npm run build`.

## Content policy

Case studies describe work that exists. There are no invented metrics, client screenshots or confidential system details. Client code and internal systems belong to the respective companies. ATLAS numbers are derived from the published content bundle.

## Deployment

The project is connected to Vercel.

- Build command: `npm run build`
- Output directory: `dist`
- Node.js: 24.x

---

## Português

Portfólio profissional de **Enzo Bellussi**, engenheiro de software em São Paulo. O inglês é o idioma padrão, com versão completa em português, estudos de caso de produtos, experiência e currículos para download.

- **No ar:** [bellussi.dev](https://bellussi.dev)
- **Projeto principal:** [ATLAS](https://atlas.bellussi.dev) — enciclopédia visual com grafo de conhecimento e fontes em cada afirmação.
- **Ferramentas e projetos open source:** Deploy Preflight, Local Webhook Recorder, Compose Doctor, Scriptorium, Dalibre Plugins (Hardcover, ISBN Brasil, Open Library) e contribuições ao Dalibre.
- **Currículos:** `public/curriculo-en.pdf` e `public/curriculo-pt.pdf`; fontes em `cv/`.
- **Lighthouse:** 100 em performance, acessibilidade, boas práticas e SEO no mobile e no desktop.

Para rodar localmente, use Node.js 24:

```sh
npm ci
npm run dev
```

Os textos em português ficam em `src/translations.js`; o HTML contém o inglês, que é o idioma padrão. Os fatos bilíngues de experiência e produtos ficam em `src/content/portfolio.js`. O README dos currículos, com instruções de compilação LaTeX, está em [`cv/README.md`](cv/README.md).
