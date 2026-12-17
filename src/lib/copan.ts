// A drawing model, not a survey. All dimensions below are in model units.
// The tangent angle varies continuously along the S. Offsetting along the
// local normal keeps the brises parallel, even as the façade turns away.
const bays = 24;
const spacing = 875 / bays;
const sine = 0.475;
const cosine = Math.sqrt(1 - sine * sine);
const bearing = (t: number) => -0.4 - 0.92 * Math.cos((2 * Math.PI * t) / bays);
export const range = (count: number) => Array.from({ length: count }, (_, i) => i);
export const projectHeight = (h: number) => +(h * cosine).toFixed(2);
// Integrate once at build time. Each lookup projects (plan X, plan Z, height)
// onto the same orthographic camera, with no perspective scale or runtime JS.
const steps = 64;
const axis = [{ x: 681, z: 0 }];
for (let i = 0; i < bays * steps; i++) {
  const a = bearing((i + 0.5) / steps);
  const { x, z } = axis[i]!;
  axis.push({ x: x + (Math.cos(a) * spacing) / steps, z: z + (Math.sin(a) * spacing) / steps });
}
export function point(t: number, depth: number, height = 0) {
  const { x, z } = axis[Math.round(t * steps)]!;
  const a = bearing(t);
  return [
    +(x - depth * Math.sin(a)).toFixed(1),
    +(708 + (z + depth * Math.cos(a)) * sine - height * cosine).toFixed(1),
  ] as const;
}
// Quadratic arcs through the projected midpoint keep the vector payload small.
function edge(from: number, to: number, d: number, h: number) {
  const segments = Math.ceil(Math.abs(to - from) / 2);
  const step = (to - from) / segments;
  return range(segments)
    .map((i) => {
      const s = from + i * step,
        e = s + step;
      const [x, y] = point(s, d, h),
        [ex, ey] = point(e, d, h),
        [mx, my] = point(s + step / 2, d, h);
      return `Q${+(2 * mx - (x + ex) / 2).toFixed(1)},${+(2 * my - (y + ey) / 2).toFixed(1)} ${ex},${ey}`;
    })
    .join("");
}
export const sweep = (a: number, b: number, d: number, h = 0) => `M${point(a, d, h)}${edge(a, b, d, h)}`;
export const deck = (a: number, b: number, back: number, front: number, h = 0) =>
  `${sweep(a, b, back, h)}L${point(b, front, h)}${edge(b, a, front, h)}Z`;
export const face = (a: number, b: number, d: number, h: number, base = 0) =>
  `${sweep(a, b, d, base)}L${point(b, d, base + h)}${edge(b, a, d, base + h)}Z`;
export const endWall = (a: number, back: number, front: number, h: number, base = 0) =>
  `M${point(a, back, base)}L${point(a, front, base)}v${-projectHeight(h)}L${point(a, back, base + h)}Z`;
export const posts = (a: number, b: number, d: number, h: number, interval = 1, base = 0) =>
  range(Math.round((b - a) / interval) + 1)
    .map((i) => `M${point(a + i * interval, d, base)}v${-projectHeight(h)}`)
    .join("");
// Each of the six sections opens at a different level. A section's front,
// rear, interior partitions and aperture share the same structural grid.
export const pitch = projectHeight(20);
export const floors = 17;
export const sections = range(6)
  .reverse()
  .map((i) => {
    const a = i * 4,
      b = a + 4;
    return {
      a,
      b,
      cut: 3 + 2 * i,
      units: range(4)
        .reverse()
        .map((j) => a + j),
    };
  });
export function copanSvg(pt: boolean) {
  const arcade = projectHeight(58);
  const lift = (dy: number) => `translate(0 ${-dy})`;
  const vents = [
    [1, 3, -32, 14, 16],
    [5.5, 7, -42, -11, 13],
    [9, 11, -30, 7, 18],
    [15, 16, -18, 38, 12],
    [18, 20, -40, 8, 21],
    [21.5, 23, -22, 24, 13],
  ] as const;
  const shops = [0, 2, 4, 7, 9, 11, 14, 16, 18, 21, 23];
  const stairs = range(9)
    .map((i) => endWall(0, -40 + i * 7, -32 + i * 7, 2.5, 20 - i * 2.25))
    .join("");
  return `<svg class="city" viewBox="0 0 1440 820" fill="none" stroke-linejoin="round" aria-hidden="true">
<defs>
<linearGradient id="cp-concrete" gradientUnits="userSpaceOnUse" x1="733" x2="1399"><stop stop-color="var(--concrete)"/><stop offset=".18" stop-color="var(--sunlit)"/><stop offset=".4" stop-color="var(--shade)"/><stop offset=".65" stop-color="var(--shade)"/><stop offset=".86" stop-color="var(--sunlit)"/><stop offset="1" stop-color="var(--concrete)"/></linearGradient>
<linearGradient id="cp-glazing" gradientUnits="userSpaceOnUse" x1="733" x2="1399"><stop stop-color="var(--frame)"/><stop offset=".14" stop-color="var(--reflection)"/><stop offset=".38" stop-color="var(--frame)"/><stop offset=".56" stop-color="var(--frame)"/><stop offset=".75" stop-color="var(--reflection)"/><stop offset="1" stop-color="var(--frame)"/></linearGradient>
<pattern id="cp-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(48)"><path d="M0 0V5" stroke="var(--muted)" opacity=".6"/></pattern>
<g id="cp-end" fill="var(--wall)"><path d="${endWall(0, -64, 58, 20)}"/><path d="${endWall(0, -40, -7, 6.5, 8) + endWall(0, -4, 12, 6.5, 8)}" fill="var(--frame)"/><path d="${endWall(0, -39, -8, 4.5, 9)}" fill="currentColor"/><path d="${endWall(0, 51, 61, 20)}" fill="var(--frame)"/></g>
<g id="cp-stairs"><path d="${stairs}" fill="var(--warm)" stroke-width=".55"/><path d="M${point(0, -40, 29)}L${point(0, 23, 9)}v-8" stroke="var(--warm)"/></g>
${sections
  .map(
    ({
      a,
      b,
      units,
    }) => `<g><g id="cp-fin-${a}"><path d="${face(a, b, 64, 1.45)}" fill="var(--shade)"/><path d="${deck(a, b, 53, 64, 1.45)}" fill="url(#cp-concrete)"/><path d="${sweep(a, b, 64, 1.45)}" stroke="var(--rim)" stroke-width=".58"/></g>
<g class="plan" id="cp-storey-${a}"><path d="${face(a, b, 53, 20)}" fill="url(#cp-glazing)"/><path d="${face(a + 1.25, a + 1.875, 53, 18) + face(a + 2, a + 2.25, 53, 18)}" fill="currentColor" stroke="none"/><path d="${posts(a, b, 53, 20, 0.25)}" stroke="var(--concrete)" stroke-opacity=".44" stroke-width=".64"/><use href="#cp-fin-${a}"/><use href="#cp-fin-${a}" y="${-pitch / 2}"/><path d="${posts(a, b, 63, 20)}" stroke="var(--frame)" stroke-width="1.15"/>${a === 0 ? '<use href="#cp-end"/>' : ""}</g>
<g id="cp-apartments-${a}"><path d="${deck(a, b, -64, 64)}" fill="var(--slab)"/><path d="${face(a, b, 64, 2, -2)}" fill="var(--concrete)"/><path d="${face(a, b, -24, 16)}" fill="var(--wall)"/>${units
      .map(
        (t) =>
          `<g><path d="${face(t + 0.125, t + 0.375, -24, 12)}" fill="var(--warm)"/><path d="${deck(t + 0.5, t + 0.875, 17, 44)}" fill="var(--shade)"/><path d="${face(t + 0.55, t + 0.875, 29, 8)}" fill="var(--concrete)"/><path d="${endWall(t + 0.5, -22, 5, 12) + endWall(t, -24, 60, 16)}" fill="var(--concrete)"/><path d="${endWall(t, 6, 16, 11)}" fill="var(--frame)"/></g>`,
      )
      .join("")}</g></g>`,
  )
  .join("")}
</defs>
<g class="plan"><path d="${deck(0, 24, -92, 102)}" transform="translate(-80 13)" fill="url(#cp-hatch)"/><g stroke="var(--line)" stroke-width="1"><path d="${deck(0, 24, -92, 102)}" fill="var(--face)"/><path d="${sweep(0, 24, 114) + sweep(0, 24, 128)}"/><path d="${sweep(0, 24, 121)}" stroke-dasharray="12 7"/></g></g>
<g stroke="var(--line)"><path d="M-20 659 594 745 920 788M-20 676 588 759 869 797M-20 744 460 810M531 737 400 839M121 696 -60 806M388 733 229 832M1451 571 1187 844"/></g>
<g data-copan stroke="var(--frame)" stroke-width=".78" color="var(--reflection)">
<g data-pilotis class="plan"><path d="${face(0, 24, -25, 56)}" fill="var(--core)"/><path d="${deck(0, 24, -25, 58)}" fill="var(--wall)"/><path d="${sweep(0, 24, 23, 3)}" stroke="var(--sunlit)" stroke-width="3"/>${shops
    .map((a, i) => {
      const b = a === 23 ? 24 : a + 1.9;
      const rise = i * 0.5;
      return `<g><path d="${face(a, b, 40, 39, rise)}" fill="url(#cp-glazing)"/><path d="${face(a + 0.18, b - 0.125, 40, 24, 3 + rise)}" fill="${i % 3 === 1 ? "var(--sunlit)" : "var(--warm)"}" opacity="${i % 3 === 0 ? ".52" : ".9"}"/><path d="${face(a + 0.25, a + 0.5, 41, 24, rise)}" fill="var(--frame)"/><path d="${posts(a, b, 41, 33, 0.25, rise)}" stroke-width="1.3"/><path d="${face(a, b, 42, 4, 30 + rise)}" fill="var(--warm)"/><path d="${deck(a, b, 40, 58, 35 + rise)}" fill="var(--shade)"/><path d="${face(a, b, 58, 3, 33 + rise)}" fill="var(--sunlit)"/></g>`;
    })
    .join(
      "",
    )}<path d="${endWall(0, -56, 41, 56)}" fill="var(--shade)"/><path d="${endWall(0, -51, -20, 29, 5) + endWall(0, -10, 36, 29, 5)}" fill="var(--warm)"/><path d="${endWall(0, -44, -31, 30)}" fill="var(--frame)"/><path d="${posts(0, 24, 55, 58)}" stroke-width="7"/><path d="${posts(0, 24, 56, 58)}" stroke-width="4" stroke="var(--wall)"/>${[
    6, 13, 20,
  ]
    .map((a) => `<path d="${deck(a, a + 0.75, 30, 102, 1)}" fill="var(--concrete)"/>`)
    .join(
      "",
    )}<path d="${deck(0, 24, -64, 66, 58)}" fill="var(--shade)"/><path d="${face(0, 24, 66, 4, 54)}" fill="var(--concrete)"/><path d="${endWall(0, -64, 66, 4, 54)}" fill="var(--wall)"/></g>
<g transform="${lift(arcade)}"><g data-interior fill="var(--core)"><path d="${face(0, 24, -42, 345)}"/><path d="${endWall(0, -64, -42, 345)}"/><path d="${posts(0, 24, -42, 345, 2)}" stroke="var(--frame)" stroke-width="2"/>${sections
    .map(
      ({ a, b, cut, units }) =>
        `<g transform="${lift(cut * pitch)}">${range(5)
          .map(
            (i) =>
              `<g transform="${lift(i * pitch)}"><g class="plan"><path d="${face(a, b, -42, 2)}" fill="var(--wall)"/><path d="${units.map((u) => face(u + 0.25, u + 0.5, -42, 13)).join("")}" fill="var(--warm)"/><path d="${deck(a, b, -42, -20)}" fill="var(--wall)"/></g></g>`,
          )
          .join("")}${
          a === 0
            ? range(5)
                .map((i) => `<use href="#cp-stairs" y="${-i * pitch}"/>`)
                .join("")
            : ""
        }</g>`,
    )
    .join("")}</g>
${sections
  .map(
    ({ a, b, cut }) =>
      `<g>${range(cut)
        .map(
          (i) => `<use href="#cp-storey-${a}" y="${-i * pitch}"${(i * 7 + a * 5) % 13 === 2 ? ' class="lit"' : ""}/>`,
        )
        .join(
          "",
        )}<g data-interior transform="${lift(cut * pitch)}"><g class="plan">${a > 0 ? `<path d="${endWall(a, -42, 53, 40, -40)}" fill="var(--wall)"/>` : ""}<use href="#cp-apartments-${a}"/>${b === 24 ? `<path d="${endWall(b, -42, 48, 107)}" fill="var(--shade)"/>` : ""}<path d="${posts(a, b, 48, 106, 2)}" stroke="var(--concrete)" stroke-width="2"/></g></g><g data-cladding transform="${lift(cut * pitch)}">${range(
        3,
      )
        .map((i) => `<use href="#cp-storey-${a}" y="${-i * pitch}"/>`)
        .join("")}</g></g>`,
  )
  .join("")}
<g class="floor upper">${sections
    .map(
      ({ a, b, cut }) =>
        `<g transform="${lift((cut + 3) * pitch)}"><path data-interior class="plan" d="${deck(a, b, -64, 53)}" fill="var(--shade)"/>${range(
          floors - cut - 3,
        )
          .map(
            (i) => `<use href="#cp-storey-${a}" y="${-i * pitch}"${(i * 7 + a * 3) % 13 === 1 ? ' class="lit"' : ""}/>`,
          )
          .join("")}</g>`,
    )
    .join(
      "",
    )}<g transform="${lift(floors * pitch)}"><g data-terrace class="plan"><path d="${deck(0, 24, -64, 69)}" fill="var(--slab)"/><path d="${face(0, 24, 69, 3)}" fill="url(#cp-concrete)"/><path d="${posts(0, 24, 69, 11, 0.25) + sweep(0, 24, 69, 11)}" stroke="var(--shade)" stroke-width=".7"/><path d="${posts(0, 24, 69, 53, 4) + posts(0, 24, -64, 53, 4)}" class="guides" stroke-dasharray="4 4" stroke="var(--muted)"/><path d="${face(0, 24, -47, 12)}" fill="var(--concrete)"/>${vents
    .map(
      ([a, b, d, f, h]) =>
        `<g><path d="${face(a, b, f, h)}" fill="var(--wall)"/><path d="${endWall(a, d, f, h)}" fill="var(--shade)"/><path d="${deck(a, b, d, f, h)}" fill="var(--sunlit)"/><path d="${face(a + 0.25, a + 0.5, f, 10)}" fill="var(--frame)"/></g>`,
    )
    .join("")}</g>
<g class="floor roof plan" data-roof><path d="${endWall(0, -66, 70, 4)}" fill="var(--shade)"/><path d="${face(0, 24, 70, 4)}" fill="var(--wall)"/><path d="${deck(0, 24, -66, 70, 4)}" fill="var(--slab)"/><path d="${sweep(0, 24, 28, 4) + sweep(0, 24, -25, 4) + posts(0, 24, 66, 4)}" stroke="var(--shade)" stroke-width=".65"/><path d="${face(4, 19, 21, 10, 4)}" fill="var(--wall)"/><path d="${deck(4, 19, -18, 21, 14)}" fill="var(--concrete)"/><path d="${face(4, 19, 21, 2, 12)}" fill="var(--warm)"/><path d="${deck(1, 3, -39, 24, 4) + deck(20, 23, -34, 32, 4)}" fill="url(#cp-hatch)"/></g></g></g></g></g>
<g class="annotations"><g stroke="var(--muted)" stroke-width="1.25"><path d="M722 120H758L795 174M483 483H582L658 524M1010 751H936L905 637"/></g><g fill="var(--red)" stroke="var(--paper)" stroke-width="1.5"><circle cx="795" cy="174" r="4"/><circle cx="658" cy="524" r="4"/><circle cx="905" cy="637" r="4"/></g><g fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="17" font-weight="550"><text x="722" y="111">${pt ? "Cobertura" : "Roof"}</text><text x="483" y="475">${pt ? "Apartamentos" : "Apartments"}</text><text x="1022" y="757">${pt ? "Galeria comercial" : "Shopping arcade"}</text></g></g>
</svg>`;
}
