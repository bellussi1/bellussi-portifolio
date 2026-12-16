# Portfolio validation

Run npm test for Astro diagnostics and the procedural geometry unit test. Use Node 24 and a clean lockfile install. The pull request workflow runs
these checks without deployment credentials.

```sh
npm ci
npm run lint
npm run check
npm run build
npm run test:indexing
npx playwright install chromium firefox webkit
npm run test:e2e
```

Use `npm run format -- <paths>` on edited files. Playwright starts a local
preview on port 4417 and serves the last build. Rebuild after source edits.
Trace archives for failures live under ignored `test-results/`.

## Coverage

- On Windows, 35 tests passed across four routes. Chromium, Firefox and
  WebKit exercised pointer response, scroll and reduced motion, native details, gallery keyboard navigation, dialog
  dismissal and focus return, internal links and fragments, theme persistence,
  edition switching, browser history, language navigation and static content
  with scripting disabled. WebKit skips links during Tab traversal on this
  host, so the skip link receives explicit focus before testing Enter.
- Reflow assertions compare document and viewport widths at 320, 768, 1280
  and 2560 CSS pixels at 100% and 200% root font size. This does not detect
  clipped descendants or simulate every browser zoom implementation.
- Chromium alone runs the eight axe and appearance tests at 320 (touch)
  and 1440 px, both themes. The corresponding 16 Firefox/WebKit entries
  are deliberately skipped. Automated checks target WCAG A and AA tags
  through 2.2. Manual screen reader and physical device testing remain
  separate. External sites are outside the automated HTTP assertions.

## Visual comparison

The final local comparison passed eight tests covering 16 states. Generate 16 first-viewport baselines locally on a reviewed build. Keep the
same OS, fonts and browser revision for comparison. PNG fixtures stay local
in ignored `.visual-baseline/` because platform font rasterization differs.
CI runs the functional and axe checks independently of these local images.

```powershell
$env:VISUAL = '1'
npm run test:e2e -- --project=chromium --grep appearance --update-snapshots
# Rebuild after changing the UI, then compare against the saved images.
npm run test:e2e -- --project=chromium --grep appearance
Remove-Item Env:VISUAL
```

## Lighthouse

Local Lighthouse 13.8.0, headless Chrome, Portuguese routes. Default simulated
mobile throttling and desktop preset. Baseline is the initial working tree on
7a733e3, including the existing hero edits. Scores describe lab runs on a
shared workstation. No field INP or production cache data was available.
Total blocking time (TBT) is a lab diagnostic, not an INP measurement.

Two paired runs per profile on the initial and intermediate São Paulo builds
using Vite preview with compression, followed by one run per final route and
profile after the typography and cover changes. Values in
each cell follow run order. Accessibility, Best Practices and SEO scored
100 throughout. All São Paulo runs met LCP and CLS targets. Performance
did **not** consistently meet the >95 goal. Mobile TBT varied by over
800 ms even for identical markup. The largest task in the first pair was
classified as unattributable by Lighthouse. A separate browser trace showed
substantial layout work. Repeat on an isolated runner before attributing
the score difference to any particular UI change.

| Build | Profile | Performance | LCP (s) | CLS | TBT (ms) | Transfer (KiB) |
| --- | --- | --- | --- | --- | --- | --- |
| Initial | Mobile | 72 / 77 | 1.17 / 1.35 | .0039 / .0002 | 2127 / 1078 | 92.1 |
| São Paulo (intermediate) | Mobile | 70 / 74 | 1.48 / 1.31 | 0 / 0 | 2182 / 1311 | 92.6 |
| Initial | Desktop | 86 / 100 | .41 / .33 | .0006 / .0006 | 309 / 0 | 146.7 |
| São Paulo (intermediate) | Desktop | 84 / 94 | .38 / .36 | 0 / 0 | 345 / 192 | 147.1 |
| `/` | Mobile | 84 | 1.06 | .0003 | 638 | 95.6 |
| `/` | Desktop | 100 | .35 | .0004 | 47 | 150.1 |
| `/archive/` | Mobile | 96 | 1.06 | .0040 | 219 | 102.6 |
| `/archive/` | Desktop | 100 | .38 | .0103 | 0 | 157.2 |

The last four rows above are single runs after removing the pointer glow and background blur. Before removal, São Paulo mobile scored 85, 77 and 75 across three runs. This variation is too large to infer a causal performance gain from the effect removal. The mobile LCP element was the role description on São Paulo and the
surname on the alternate cover. São Paulo mobile remains below the
performance threshold. The separate Agentic Browsing category scored
75 with the preview server, which returns fallback HTML for a missing
`/.well-known/ard.json` request.

Rebuild each revision and run `npx vite preview --host 127.0.0.1 --port 4424`.
In another terminal:

```sh
npx lighthouse@13.8.0 http://127.0.0.1:4424/ --chrome-flags="--headless=new" --output=json --output-path=test-results/mobile.json
npx lighthouse@13.8.0 http://127.0.0.1:4424/ --chrome-flags="--headless=new" --preset=desktop --output=json --output-path=test-results/desktop.json
```

## Desktop-focused revision

Single lab runs after the gallery and responsive motion changes. Accessibility, Best Practices and SEO scored 100 throughout. The São Paulo mobile performance score remains below target. The 1-point changes on mobile fall inside the variation seen on the same machine.

| Route | Profile | Performance | LCP (s) | CLS | TBT (ms) | Transfer (KiB) |
| --- | --- | --- | --- | --- | --- | --- |
| / | Desktop | 100 | .35 | .0004 | 56 | 118.4 |
| /archive/ | Desktop | 100 | .29 | .0103 | 0 | 125.5 |
| / | Mobile | 83 | 1.31 | .0003 | 670 | 96.2 |
| /archive/ | Mobile | 97 | 1.06 | .0040 | 205 | 103.3 |
