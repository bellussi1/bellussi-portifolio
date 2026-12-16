# Two editions

## Design review

São Paulo retains the original engraving, Bricolage Grotesque, asphalt, concrete and red. Its route connects the city to the MASP case study, two employment stops, the project list, biography and the bridge at contact. Click the sun to change theme. The separate edition link is available throughout.

For B, the original observatory and serif treatment was rejected after review. These are preliminary Chromium studies at 1366 × 800. Scores are design judgments from 1 to 5, not user measurements. The columns assess originality, avoidance of stock motifs, clarity of role, composition, interaction, feasibility, cost and mobile adaptability respectively.

| Study | Original | Restraint | Role | Art | Interaction | Feasible | Cost | Mobile |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Curves](images/study-0.webp) | 4 | 4 | 4 | 5 | 5 | 5 | 4 | 4 |
| [Vanishing point](images/study-1.webp) | 3 | 4 | 3 | 3 | 4 | 5 | 5 | 2 |
| [Cut paper](images/study-2.webp) | 3 | 3 | 4 | 4 | 3 | 5 | 5 | 3 |

The second study separates the two parts of the name with a horizon that moves as you scroll. The thin blue rays run directly across the letters, leaving little room for touch navigation. The third uses a monospace name and sliding cutouts to reveal links. The circle and triangle compete with the reading order.

The first study let the name take over the viewport while keeping the role in the first line. Its first render collides with the bottom links and loses contrast where two inks cross. In the implementation, the name is in flow with a contrasting outline. Four links stay in the reading order on narrow screens. A continuous bundle of curves contracts toward ATLAS. Readers can follow real relationships, then jump between repositories via branches of the same graphic. Experience follows the project index. The closing chapters reduce the illustration to type and make room for the contact actions.

## Component and motion guide

- The four static entry files select a locale. Portfolio derives the edition once and composes the page. Layout reuses each language’s canonical URL and JSON-LD for both editions. Only São Paulo appears in the sitemap. The same translations and release data feed both.
- FloatingHeader uses ordinary links and native browser history. The edition link adds the visible section on activation. Language navigation preserves the edition. Without scripting the links still work from the top. Theme storage and theme changes need JavaScript.
- Hero embeds the untouched city SVG. The three layers drift by 12, 26 and 48 px as the cover leaves, linearly tied to scroll. ArchiveCover renders 46 cubic paths at build time. Pointer movement adjusts control points with 15% interpolation per frame until within half a pixel. Only screens at least 64rem wide with a fine primary pointer recalculate curves. Touch and smaller screens use the static drawing. The surname shifts by 6vw during the first 80% of the exit. No perpetual animation loop.
- ProjectIndex uses ordinary fragment links. Current, hovered and focused branches increase opacity in 180 ms ease-out. The desktop index stays beside the work. Small screens read links first. AtlasFlagship provides native details for graph edges, gallery and FAQ. Experience, WorkGrid and SectionsFooter share the rest of the content. NumericText formats highlights and BrandLogo contains the supplied marks.
- Theme changes open a radial clip for 520 ms with exponential ease-out. Cross-document transitions sweep diagonally in opposite directions in 360 ms. Gallery changes move 2% along the selection direction in 320 ms. Navigation underlines follow focus in 220 ms. These effects use the same timing on touch and keyboard. The São Paulo route fills from the first job as it enters. Archive headings move 2vw into alignment during entry. Both are linear scroll timelines with static fallbacks. Unsupported engines change pages directly. Reduced motion keeps the paths static and skips transitions, drift and smooth wheel handling. SVG path updates cost paint time, so scroll updates stop outside the opening. No new runtime library.

## Budgets

Target LCP ≤ 2.5 s, field INP ≤ 200 ms, CLS ≤ 0.1. Aim for 100 in all Lighthouse categories and require performance >95 in lab. Keep first-party initial scripts under 30 KiB gzip, the opening artwork under 180 KiB, no new runtime dependency. Use local type, static HTML and native navigation. Lighthouse cannot establish field INP.

## Desktop art direction

The [city](images/portfolio-wide.webp) and [archive](images/archive-wide.webp) covers were checked at 1920 × 1080 and 2560 × 1080. Wide city layouts scale the name and engraving with available height. At 64rem and above, the sun rises in 900 ms and the three architectural layers settle in 700–860 ms. The alternate drawing unfolds in 850 ms. Each uses exponential ease-out, with no delay on text or actions. The active project branch draws over 520 ms. SVG motion has paint cost, so smaller screens skip the layered entrance, path recalculation and branch animation. Reduced motion leaves the final geometry intact.

The gallery uses a vertical tab list on desktop. The active marker expands over 320 ms and the selected panel enters vertically, tracking the arrow key direction. Below 64rem the controls return to a horizontal list. Both layouts keep Home and End navigation.
