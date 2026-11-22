# Changelog

All notable changes to this project will be documented in this file.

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
