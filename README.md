# Enzo Bellussi · Portfolio

Personal portfolio of a front-end engineer in São Paulo, Brazil. It brings together my work at MarketData and Banco do Brasil, open-source projects, and a case study on how I built ATLAS.

[Portfolio in Portuguese](https://bellussi.dev/) · [Portfolio in English](https://bellussi.dev/en/) · [LinkedIn](https://www.linkedin.com/in/enzo-bellussi/) · [GitHub profile](https://github.com/bellussi1)

[Resume in English (PDF)](https://bellussi.dev/curriculo-en.pdf) · [Currículo em português (PDF)](https://bellussi.dev/curriculo-pt.pdf) · [Email](mailto:enzobellussi3@gmail.com)

<a href="https://bellussi.dev/en/">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="docs/images/portfolio-desktop-light.webp">
    <img src="docs/images/portfolio-desktop-dark.webp" width="1440" height="910" alt="Portfolio homepage with the introduction and a São Paulo engraving of the Copan Building, Farol Santander and MASP">
  </picture>
</a>

<details>
<summary>Mobile preview</summary>

<img src="docs/images/portfolio-mobile-dark.webp" width="390" height="844" alt="Portuguese portfolio on a phone, with the contact button above the São Paulo illustration">

</details>

## Selected work

- [ATLAS case study](https://bellussi.dev/en/#atlas) explains how a typed knowledge graph supports an open encyclopedia with cited claims. [Explore ATLAS](https://atlas.bellussi.dev/)
- [Professional experience](https://bellussi.dev/en/#experience) covers front-end work for enterprise clients in manufacturing and digital payments at MarketData and the international operations portal at Banco do Brasil.
- [Projects and open source](https://bellussi.dev/en/#work) includes the searchable catalogue for the USP Book Fair, developer tools and contributions to Dalibre.

## How it works

Astro generates static HTML in Portuguese and English. Tailwind CSS and a small TypeScript entry point handle styling and interactions. The São Paulo illustrations are inline SVGs, and the fonts and responsive WebP screenshots are self-hosted. The ATLAS gallery has keyboard controls, the FAQ works without JavaScript, and scroll effects respect reduced motion.

The alternate edition lives at `/archive/` and `/en/archive/`. On desktop its SVG follows the pointer and scroll. Narrow screens keep a static drawing. Project links branch from one index. Both editions share data, résumés and chapter IDs.

<img src="docs/images/archive-desktop-dark.webp" width="1440" height="910" alt="Archive cover with a bundle of red curves crossing the name">
<img src="docs/images/archive-mobile-light.webp" width="390" height="844" alt="English mobile cover with direct project, résumé and contact links">

See [design and architecture](docs/editions.md), [research](docs/discovery.md), [project sources](docs/evidence.md) and [QA results](docs/qa.md).

Each locale has its own canonical URL, share images, and metadata. The build also includes a sitemap, crawler guidance, and a custom 404 page.

## Development

Use Node.js 24 and the committed lockfile to run the site locally.

```sh
npm ci
npm run dev
```

Run the source and production checks before opening a pull request.

```sh
npm run lint
npm run check
npm run build
npm run test:indexing
npx playwright install chromium firefox webkit
npm run test:e2e
npm run preview
```

The indexing tests check canonical URLs, language alternates, the sitemap, share images and FAQ parity in the generated HTML.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/pages/` | Portuguese and English entry points |
| `src/layouts/Layout.astro` | Page shell and localized sharing metadata |
| `src/components/` | Portfolio sections and interactive markup |
| `src/i18n/` | Typed Portuguese and English copy |
| `src/data/portfolio.ts` | Experience, projects and dated ATLAS metrics |
| `src/assets/svg/` | Original São Paulo illustrations, inlined at build time |
| `public/` | Served fonts, WebP screenshots, sharing cards, sitemap and resumes |
| `docs/images/` | README screenshots |
| `cv/` | LaTeX resume sources and build notes |

Update both locales when changing copy. Keep the localized image paths and alt text in sync with the layout.

Changes go through `develop` and a pull request to `main`. The production workflow publishes `dist/` to Cloudflare Pages. See the [changelog](CHANGELOG.md), [releases](https://github.com/bellussi1/bellussi-portifolio/releases) and [project handoff](docs/ACTIVE_CONTEXT.md).

## Português

Portfólio profissional de Enzo Bellussi, engenheiro front-end em São Paulo. A versão em português reúne minha experiência, projetos de código aberto, o estudo de caso do ATLAS e os links de contato. [Abrir o portfólio](https://bellussi.dev/)

Para rodar localmente, use Node.js 24, `npm ci` e `npm run dev`. Os textos ficam em `src/i18n/`, e os dados da experiência e dos projetos ficam em `src/data/portfolio.ts`.
