# Changelog

All notable changes to this project will be documented in this file.

## Unreleased

- Put role, level, employers and résumé on both covers. Add a bilingual alternate edition with a procedural drawing, a project index and shared canonical URLs.
- Update ATLAS to v0.28.0, add an interactive graph excerpt and document the scope of Acervo USP metrics.
- Add pull request checks for lint, static pages, multi-engine navigation and accessibility.

## [v2.0.0] — 2026-12-02

The São Paulo redesign makes the bilingual portfolio, the ATLAS case study and the contact path work together on desktop and mobile.

### Portfolio

- Rebuilt the visual identity around the original São Paulo illustrations, with light and dark themes and a theme switch on the sun in the hero.
- Expanded the ATLAS case study with responsive desktop screenshots, a keyboard-accessible gallery and a technical FAQ.
- Reworked the experience, projects, biography and contact copy in Portuguese and English.
- Improved narrow-screen and landscape layouts, touch targets and section spacing on desktop.

### Search and performance

- Added localized Open Graph and X cards, search metadata checks in CI and an HTTP 404 page.
- Reduced first-load font and JavaScript payloads, added responsive images and improved mobile parallax composition.
- Kept wheel smoothing in sync with the system motion preference and preserved an HTML fallback for FAQ answers.

## [v1.0.0] — 2026-11-21

First production release on the custom domain **`https://bellussi.dev`**, hosted on Cloudflare Pages.

### Domain & Deployment
- Migrated canonical origin, Open Graph/Twitter metadata, `robots.txt`, `sitemap.xml`, JSON-LD structured data, and ATS LaTeX resumes (`cv/curriculo-en.tex`, `cv/curriculo-pt.tex`) to `https://bellussi.dev`.
- Updated the ATLAS flagship case study links, live captures, and metrics to `https://atlas.bellussi.dev` (v0.5.0+ alignment).
- Added automated Direct Upload CI deployment to Cloudflare Pages (`.github/workflows/deploy-pages.yml`) on pushes to `main`.
- Configured `www.bellussi.dev` → `https://bellussi.dev` `301` redirect on Cloudflare.

### Security & Performance
- Added `public/_headers` with `Strict-Transport-Security` (`preload`), strict `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and 1-year immutable caching for `/assets/*` and `/fonts/*`.
- Enabled Cloudflare zone-level Full Strict SSL, Always Use HTTPS, TLS 1.2+ minimum, HSTS preload, Early Hints, DNSSEC, and `/.well-known/security.txt`.
