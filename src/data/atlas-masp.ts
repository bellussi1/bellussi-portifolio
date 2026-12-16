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
