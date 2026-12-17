type Point3 = [number, number, number];
type Point2 = [number, number];
export const maspView = { width: 920, height: 526 };
// Coordinates describe an editorial model, not a measured survey. x follows
// Av. Paulista; y is level above the belvedere; z is depth into the block.
// The front glazing cantilevers ahead of the first concrete frame.
export const glass = { left: 6, right: 78, upper: 17.05, lower: 8.85, front: 0, back: 30 };
const eye: Point3 = [133, 44, -130];
const target: Point3 = [42, 13, 15];
const dot = (a: Point3, b: Point3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Point3, b: Point3): Point3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const norm = (v: Point3): Point3 => {
  const length = Math.hypot(...v);
  return [v[0] / length, v[1] / length, v[2] / length];
};
const forward = norm([target[0] - eye[0], target[1] - eye[1], target[2] - eye[2]]);
const right = norm(cross([0, 1, 0], forward));
const up = cross(forward, right);
const focal = 1510;
export const projectMasp = ([x, y, z]: Point3): Point2 => {
  const v: Point3 = [x - eye[0], y - eye[1], z - eye[2]];
  const scale = focal / dot(v, forward);
  return [maspView.width / 2 + dot(v, right) * scale, 222 - dot(v, up) * scale];
};
const fmt = (n: number) => Number(n.toFixed(2));
const plot = (p: Point3) =>
  projectMasp(p)
    .map((n) => Number(n.toFixed(1)))
    .join(",");
export const polygon = (...points: Point3[]) => points.map(plot).join(" ");
export const line = (start: Point3, end: Point3) => "M" + plot(start) + "L" + plot(end);
const plate = { left: 27, right: 59, upper: 16.55, lower: 9.48, depth: -0.07 };
const plateCorners = (edge: number): Point3[] => [
  [plate.left - edge, plate.upper + edge, plate.depth],
  [plate.right + edge, plate.upper + edge, plate.depth],
  [plate.right + edge, plate.lower - edge, plate.depth],
  [plate.left - edge, plate.lower - edge, plate.depth],
];
export const plateRim = polygon(...plateCorners(0.34));
// The lazy HTML image remains accessible. Skew aligns its baseline with
// the same plane; the exact quadrilateral masks the small depth taper.
const corners = plateCorners(0).map(projectMasp);
const [tl, tr, br, bl] = corners as [Point2, Point2, Point2, Point2];
const x0 = Math.min(...corners.map(([x]) => x));
const width = Math.max(...corners.map(([x]) => x)) - x0;
const slope = ((tr[1] + br[1]) / 2 - (tl[1] + bl[1]) / 2) / ((tr[0] + br[0]) / 2 - (tl[0] + bl[0]) / 2);
const yLocal = corners.map(([x, y]) => y - slope * (x - x0));
const y0 = Math.min(...yLocal);
const height = Math.max(...yLocal) - y0;
const pct = (part: number, whole: number) => fmt((part / whole) * 100) + "%";
const clip = corners.map(([x], i) => pct(x - x0, width) + " " + pct(yLocal[i]! - y0, height)).join(",");
export const maspPreviewStyle = {
  "--plate-x": pct(x0, maspView.width),
  "--plate-y": pct(y0, maspView.height),
  "--plate-w": pct(width, maspView.width),
  "--plate-h": pct(height, maspView.height),
  "--plate-skew": fmt((Math.atan(slope) * 180) / Math.PI) + "deg",
  "--plate-clip": "polygon(" + clip + ")",
};
export function maspSvg() {
  const range = (n: number) => Array.from({ length: n }, (_, i) => i);
  const { left, right, upper, lower, front, back } = glass;
  const nearPortal = 5.45;
  const farPortal = 24.7;
  const portalDepth = 3.75;
  const portalTop = 22.25;
  const beamBase = 17.55;
  const support = 4.6;
  const span = 84;
  const roofY = 16.9;
  const deckY = 8.02;
  const roofRibs = range(25).map((i) => 7 + i * 2.84);
  const closed = (points: string) => "M" + points.replaceAll(" ", "L") + "Z";
  const quadFront = (a: number, b: number, hi: number, lo: number) =>
    polygon([a, hi, front], [b, hi, front], [b, lo, front], [a, lo, front]);
  const quadSide = (a: number, b: number, hi: number, lo: number) =>
    polygon([right, hi, a], [right, hi, b], [right, lo, b], [right, lo, a]);
  const horizontal = (a: number, b: number, z0: number, z1: number, y: number) =>
    polygon([a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1]);
  const rightSide = (x: number, y0: number, y1: number, z0: number, z1: number) =>
    polygon([x, y1, z0], [x, y1, z1], [x, y0, z1], [x, y0, z0]);
  const portalFace = (z: number) =>
    polygon(
      [0, 0, z],
      [0, portalTop, z],
      [span, portalTop, z],
      [span, 0, z],
      [span - support, 0, z],
      [span - support, beamBase, z],
      [support, beamBase, z],
      [support, 0, z],
    );
  const glassColumns = range(36).map((i) => left + (i / 35) * (right - left));
  const sideColumns = range(15).map((i) => front + (i / 14) * (back - front));
  const plaza = { left: -4, right: 88, front: -9, back: 35 };
  const people = [
    { x: 13, z: 15, h: 1.66 },
    { x: 19, z: 20, h: 1.56 },
    { x: 32, z: 10, h: 1.75 },
    { x: 41, z: 9, h: 1.57 },
    { x: 43.1, z: 8.4, h: 1.34 },
    { x: 64, z: 16, h: 1.67 },
    { x: 70, z: 4.1, h: 1.81 },
    { x: 9, z: -3.4, h: 1.72 },
  ].map(({ x, z, h }) => {
    const foot = projectMasp([x, 0, z]);
    const head = projectMasp([x, h, z]);
    return { x: foot[0].toFixed(2), y: foot[1].toFixed(2), scale: ((foot[1] - head[1]) / 21).toFixed(3) };
  });
  const rib = (a: number, b: number) => closed(horizontal(a, a + 0.49, b, 29.55, roofY + 0.62));
  return `<svg class="museum" viewBox="0 0 ${maspView.width} ${maspView.height}" fill="none" stroke-linejoin="round" aria-hidden="true">
<defs><linearGradient id="atlas-masp-curtain" x1="0" x2=".08" y1="0" y2="1"><stop stop-color="var(--masp-glass-low)"/><stop offset=".27" stop-color="var(--masp-glass-mid)"/><stop offset=".58" stop-color="var(--masp-glass-high)"/><stop offset="1" stop-color="var(--masp-glass-low)"/></linearGradient><g id="atlas-masp-person" fill="currentColor" stroke="currentColor" stroke-linecap="round"><circle cy="-18.7" r="1.9"/><path d="M-2-15.7h4l1 8h-6Z"/><path d="M-1.4-8-3.2 0M1.3-8 3.6-.3M-2-15.2-4.5-10.3M2-15.2 4.6-10.8" stroke-width="1.35"/></g></defs>
<polygon points="${rightSide(plaza.right, -0.72, 0, plaza.front, plaza.back)}" fill="var(--masp-edge)"/><polygon points="${polygon([plaza.left, 0, plaza.front], [plaza.right, 0, plaza.front], [plaza.right, -0.72, plaza.front], [plaza.left, -0.72, plaza.front])}" fill="var(--masp-edge)"/><polygon data-masp-face="plaza" points="${horizontal(plaza.left, plaza.right, plaza.front, plaza.back, 0)}" fill="var(--masp-paving)" stroke="var(--masp-edge)"/><polygon points="${horizontal(0, 86, -1.1, 29.8, 0.012)}" fill="var(--masp-shadow)" opacity=".77"/><polygon points="${horizontal(6, 83, 5, 22, 0.018)}" fill="var(--masp-shadow)" opacity=".39"/>
<path d="${range(12)
    .map((i) => line([2 + 7.1 * i, 0.025, plaza.front], [2 + 7.1 * i, 0.025, plaza.back]))
    .concat([-6, -2, 2, 7, 12, 17, 22, 27, 32].map((z) => line([plaza.left, 0.025, z], [plaza.right, 0.025, z])))
    .join(
      "",
    )}" stroke="var(--masp-joint)" stroke-width=".75" opacity=".52"/><path d="${line([plaza.left, -0.18, plaza.front], [plaza.right, -0.18, plaza.front]) + line([plaza.right, -0.18, plaza.front], [plaza.right, -0.18, plaza.back])}" stroke="var(--masp-joint)" opacity=".68"/>
<polygon points="${portalFace(farPortal)}" fill="var(--masp-red-shade)"/><polygon points="${rightSide(span, 0, portalTop, farPortal, farPortal + portalDepth)}" fill="var(--masp-red-edge)"/><polygon points="${rightSide(support, 0, beamBase, farPortal, farPortal + portalDepth)}" fill="var(--masp-red-edge)"/><polygon points="${horizontal(0, span, farPortal, farPortal + portalDepth, portalTop)}" fill="var(--masp-red-top)"/><path d="${line([0, portalTop, farPortal], [span, portalTop, farPortal])}" stroke="var(--masp-red-highlight)" opacity=".65"/>
<polygon data-masp-face="side" points="${quadSide(front, back, upper, lower)}" fill="var(--masp-side)" stroke="var(--masp-frame)"/><polygon points="${quadSide(front, back, lower, deckY)}" fill="var(--masp-edge)"/><polygon points="${horizontal(left, right, front, back, roofY)}" fill="var(--masp-roof)" stroke="var(--masp-frame)"/><polygon points="${horizontal(left, right, 12.6, 21.2, roofY + 0.02)}" fill="var(--masp-roof-channel)"/><path d="${line([left, roofY, 0], [right, roofY, 0]) + line([left, roofY + 0.05, 30], [right, roofY + 0.05, 30])}" stroke="var(--masp-roof-light)" stroke-width="1.45"/><path d="${roofRibs.map((x) => rib(x, nearPortal)).join("")}" fill="var(--masp-roof-light)"/><path d="${sideColumns.map((z) => line([right, upper, z], [right, lower, z])).join("")}" stroke="var(--masp-frame)" opacity=".88"/><path d="${[15.78, 11.76, 10.45].map((y) => line([right, y, front], [right, y, back])).join("")}" stroke="var(--masp-reflection)" opacity=".35"/>
<polygon points="${rightSide(support, 0, beamBase, nearPortal, nearPortal + portalDepth)}" fill="var(--masp-red-edge)"/><polygon points="${portalFace(nearPortal)}" fill="var(--masp-red)"/><polygon points="${rightSide(span, 0, portalTop, nearPortal, nearPortal + portalDepth)}" fill="var(--masp-red-shade)"/><polygon points="${horizontal(0, span, nearPortal, nearPortal + portalDepth, portalTop)}" fill="var(--masp-red-top)"/><path d="${line([0, portalTop, nearPortal], [span, portalTop, nearPortal]) + line([0.35, 0.18, nearPortal], [0.35, portalTop - 0.34, nearPortal])}" stroke="var(--masp-red-highlight)" opacity=".65"/><path d="${[24.4, 50.8, 72.9].map((x) => line([x, beamBase + 0.15, nearPortal], [x, portalTop - 0.13, nearPortal])).join("") + line([0.6, beamBase + 0.56, nearPortal], [83.4, beamBase + 0.56, nearPortal])}" stroke="var(--masp-red-edge)" stroke-width=".8" opacity=".52"/>
<path d="${roofRibs.map((x) => rib(x, 0.35)).join("")}" fill="var(--masp-roof-light)"/><polygon data-masp-face="front" points="${quadFront(left, right, upper, lower)}" fill="url(#atlas-masp-curtain)" stroke="var(--masp-frame)"/><polygon points="${quadFront(left, right, lower, deckY)}" fill="var(--masp-edge)" stroke="var(--masp-frame)"/><polygon points="${quadSide(0, nearPortal, upper, lower)}" fill="var(--masp-side)"/><path d="${[
    [6, 12],
    [16.2, 20.4],
    [34.8, 43.1],
    [53.5, 57.6],
    [63.8, 68],
    [72.1, 74.2],
  ]
    .map(([a, b]) => closed(quadFront(a!, b!, upper - 0.28, lower + 0.15)))
    .join(
      "",
    )}" fill="var(--masp-reflection)" opacity=".13"/><polygon points="${quadFront(left, right, 12.67, 12.05)}" fill="var(--masp-edge)" opacity=".44"/><path d="${glassColumns.map((x) => line([x, upper - 0.05, 0], [x, lower, 0])).join("")}" stroke="var(--masp-frame)" stroke-width="1.15"/><path d="${[16.65, 12.7, 12.1, 9.19].map((y) => line([left, y, 0], [right, y, 0])).join("")}" stroke="var(--masp-frame)" stroke-width="1.35"/><path d="${line([left, 16.4, 0], [right, 16.4, 0]) + line([left, 8.16, 0], [right, 8.16, 0])}" stroke="var(--masp-reflection)" opacity=".48"/><path d="${sideColumns
    .filter((z) => z < nearPortal)
    .map((z) => line([right, upper, z], [right, lower, z]))
    .join(
      "",
    )}" stroke="var(--masp-frame)"/><path d="${[15.78, 11.76, 10.45].map((y) => line([right, y, front], [right, y, nearPortal])).join("")}" stroke="var(--masp-reflection)" opacity=".35"/>
<polygon points="${plateRim}" fill="var(--masp-frame)" stroke="var(--masp-roof-light)" stroke-width="1.6"/><g color="var(--masp-people)">${people.map(({ x, y, scale }) => `<use href="#atlas-masp-person" transform="translate(${x} ${y}) scale(${scale})"/>`).join("")}</g>
</svg>`;
}
