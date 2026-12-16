# Active context

Handoff enxuto entre sessões (manter ≤ 4 KB). Revalidate with `git status` and `git log` before acting.
Histórico completo até 22/11/2026 arquivado verbatim em [`archive/ACTIVE_CONTEXT-2026-11-22.md`](archive/ACTIVE_CONTEXT-2026-11-22.md).

## Experience 3.0 · 2026-12-16

- The unslop-ui review removed decorative numbering, repeated arrows and redundant graph prompts. Keep download indicators and project status. User prioritizes desktop art direction and motion. Keep mobile efficient. Wide compositions, layered entrances and the vertical ATLAS gallery start on desktop. Touch and narrow screens skip live path recalculation.

- Branch `codex/portfolio-experience` from develop (7a733e3), no push or deployment. Production publishes from main. The original working tree had light-theme edits in Hero.astro and global.css. They remain unstaged.
- São Paulo uses the supplied inline SVGs. The alternate cover at /archive/ and /en/archive/ uses an Anton wordmark and 46 procedural curves. No planets, fictional headings or ornamental numbering. User rejected the first literary cover, mouse glow and Black Market entry.
- Layout and Portfolio keep canonical URLs on / and /en/. Use the edition link, theme and language controls independently. Preserve all anchor IDs. See [component and motion guide](editions.md), [research](discovery.md), [sources](evidence.md) and [checks](qa.md).
- ATLAS v0.28.0, 235 reading packages, 2,820 chapters, 146 itineraries, 1,510 entities, 2,024 sources, 5,677 typed relations. Résumés in cv/ and public/ match. The Acervo USP metrics refer to 25–29 November 2026 and come from the project report.
- Run lint, check, test, build, test:indexing and test:e2e. Browser binaries installed locally. Validate on real devices before release and review npm audit advisories separately. Avoid destructive forced dependency upgrades.
