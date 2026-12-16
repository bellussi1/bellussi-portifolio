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
