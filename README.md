# Enzo Bellussi — Portfolio

Portfolio of Enzo Bellussi, a front-end engineer based in São Paulo. Portuguese is the default at `/`. The English version is at `/en/`.

[Live site](https://bellussi.dev/) · [ATLAS](https://atlas.bellussi.dev/) · [LinkedIn](https://www.linkedin.com/in/enzo-bellussi/) · [GitHub](https://github.com/bellussi1)

![Portfolio sharing card](public/og-image.png)

## Development

Use Node.js 24 and the committed lockfile.

```sh
npm ci
npm run dev
npm run check
npm test
npm run build
npm run test:indexing
npm run preview
```

Astro generates both pages as static HTML. Tailwind CSS v4 and `src/styles/global.css` style the interface. The small client script adds theme controls, keyboard navigation, the ATLAS tabs and FAQ dialog. Lenis handles wheel inertia on fine pointers when reduced motion is off.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/pages/` | Portuguese and English entry points |
| `src/layouts/Layout.astro` | Page shell and localized sharing metadata |
| `src/components/` | Portfolio sections and interactive markup |
| `src/i18n/` | Typed Portuguese and English copy |
| `src/data/portfolio.ts` | Experience, projects and dated ATLAS metrics |
| `src/assets/svg/` | Original São Paulo illustrations, inlined at build time |
| `public/` | Self-hosted fonts, WebP screenshots, sharing cards, sitemap and resumes |
| `cv/` | LaTeX resume sources and build notes |

Update both locales when changing copy. ATLAS screenshots are 1440 × 900 WebP captures of the live site in light mode. Open Graph images are 1200 × 630, and the X/Twitter variants are 1200 × 600. Keep the localized image paths and alt text in sync with the layout.

The repository workflow builds `dist/` and checks canonicals, language alternates, sitemap, share images and FAQ parity before publishing to Cloudflare Pages on pushes to `main`. Local edits for the São Paulo redesign are on `develop`. See [the active handoff](docs/ACTIVE_CONTEXT.md) for captured verification and performance notes.

## Português

Portfólio profissional de Enzo Bellussi, engenheiro front-end em São Paulo. O estudo de caso principal é o ATLAS. As duas versões incluem experiência profissional, projetos e links para os [currículos](cv/README.md).

Use Node.js 24, `npm ci` e `npm run dev`. Os textos ficam em `src/i18n/`, e os dados da experiência e dos projetos ficam em `src/data/portfolio.ts`.
