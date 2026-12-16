# Add a second reading path and bring project evidence up to date

Draft for `codex/portfolio-experience` into `develop`.

## Why

The opening used to hide the role behind a slogan. Both editions now put the professional summary and résumé first. The city retains its original artwork. The alternate edition uses a responsive drawing whose curves converge on the case study and return as project navigation.

## Review

- Open /, /en/, /archive/ and /en/archive/. Compare [São Paulo](images/portfolio-desktop-dark.webp) and [Archive](images/archive-desktop-dark.webp).
- Switch edition at ATLAS, follow a cited relation, operate the gallery by keyboard, change theme and language, download the localized résumé and return via browser history.
- Check touch targets, reduced motion, narrow screens, static markup and project fragments. The public list now omits Black Market. No tracking or production service changes are required.
- See [sources](evidence.md), [motion and architecture](editions.md), [market research](discovery.md) and [validation](qa.md).

## Acceptance review

| Criterion | Decision and evidence |
| --- | --- |
| Distinct versions | Pass. Different covers, chapter order, spatial index and typography. |
| Original visual identity | Pass by design review. Custom SVG artwork and procedural curves. |
| Profession visible | Pass. Both covers show role, level, employers and location. |
| Quick résumé access | Pass. Direct PDF above the project list. No timed recruiter study. |
| Project evidence | Pass. Pinned graph data and a dated first-party fair report. |
| Contextual keywords | Pass. Job responsibilities and project decisions provide context. |
| Useful motion | Pass. Directional gallery, reading path and animated index. |
| Mobile parity | Pass in emulation. Real hardware remains unverified. |
| Keyboard navigation | Pass in automated coverage. |
| Indexability | Pass. Four HTML outputs and two canonical pages. |
| Translation | Pass by bilingual review. |
| Both themes | Pass. Visual and axe runs cover both. |
| Edition switch | Pass. History, fragment and theme tested. |
| Shared architecture | Pass. One data model and one page composition. |
| Test suite | Pass. See QA for browser-specific exclusions. |
| Performance measured | Pass for measurement. Fail for the São Paulo mobile score target. |
| Documentation | Pass. Component, motion and research notes included. |
| Avoid generic styling | Pass by visual review. Conventional controls remain for familiarity. |

## Release risks

São Paulo mobile needs further main-thread profiling. No field INP, manual screen reader session or physical-device run. The local production dependency audit returned eight findings (one critical, three high, three moderate, one low). npm proposes a breaking Astro major upgrade. Assess exposure for the static build and test a framework migration separately before release. No forced upgrade applied.

## Design self-assessment

| Area | Score | Deduction |
| --- | --- | --- |
| Originality | 16/20 | Shared section structures remain visible. |
| Art direction | 12/15 | The closing sections are less distinctive than the openings. |
| Positioning | 14/15 | No timed recruiting study. |
| Usability | 12/15 | Long project list on phones. |
| Motion | 8/10 | Some timelines require browser support. |
| Engineering | 8/10 | Dependency review remains open. |
| Performance | 3/5 | Mobile blocking time and missing field data. |
| Accessibility | 4/5 | Manual assistive technology checks pending. |
| Discovery | 5/5 | Canonical, sitemap and visible FAQ parity verified. |

Total **82/100**. This is an internal review, not an award prediction. Reverting the branch restores the existing two static routes. No migration is needed.
