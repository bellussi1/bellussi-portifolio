# AGENTS.md

Read `docs/ACTIVE_CONTEXT.md` before starting and update it when you stop.

## Project

Enzo Bellussi’s editorial portfolio uses Astro 5 static output, Tailwind CSS v4, strict TypeScript, and Node.js 24. Portuguese is at `/` and English at `/en/`. The São Paulo redesign is on `develop`. The Cloudflare Pages deployment workflow publishes from `main`.

ATLAS is the flagship case study. The typography is self-hosted, and the supplied São Paulo SVGs are inlined from `src/assets/svg/`. Preserve their markup, IDs, masks, and native aspect ratios.

## Commands

```sh
npm ci
npm run dev
npm run check
npm test
npm run build
npm run preview
```

## Rules

- Keep `src/i18n/pt.ts`, `src/i18n/en.ts`, and `src/i18n/types.ts` synchronized. Keep dated project figures in `src/data/portfolio.ts` grounded in the documented release.
- Preserve semantic HTML, keyboard navigation, visible focus, the skip link, both themes, and reduced motion. Verify at 320 px and 200% text.
- Keep screenshots in WebP or AVIF with explicit dimensions. Keep fonts locally hosted and subsetted.
- Keep the Lighthouse target at 100 in all four categories on mobile and desktop. Measure and document any performance tradeoffs.
- Finish each feature or fix with atomic local commits before handing it back. Give each commit one responsibility and include its directly related tests or documentation. Keep each commit buildable, review the staged diff, and run the relevant checks before committing.
- Never push or deploy without explicit authorization.
- Report exactly which checks ran and their results.
