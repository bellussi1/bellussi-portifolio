# Portfolio

- Node 24. Run npm ci, npm run dev, npm run check, npm test, npm run build, npm run test:indexing and npm run preview.
- Maintain PT and EN, light and dark themes, anchored navigation, structured data and both résumé PDFs.
- Cite dated figures. Keep employer and client data private.
- Use semantic HTML, visible focus, keyboard and touch controls, reduced motion and useful static fallbacks.
- Inspect desktop motion in both directions. Verify 320px, 200% text, intermediate frames and performance.
- Code style: ESLint 10 + typescript-eslint + eslint-plugin-astro for lint; Prettier 3 + prettier-plugin-astro for formatting (2 spaces, double quotes, semicolons, trailing commas, printWidth 120). Run `npm run lint`, `npm run format:check` and `npm run check` before committing.
- Keep Astro components semantic and small; put client behavior in `src/scripts` with strict TypeScript and no `any`. Reuse the UI primitives in `src/styles/global.css` instead of ad-hoc button/link styles.
- Web UI/HTML/CSS/JS guidance lives in `.agents/skills/modern-web-guidance`; consult it before changing interactive UI patterns.
- Review staged changes and make atomic local commits. No push or deployment without explicit authorization.
