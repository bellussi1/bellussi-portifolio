import { round1 } from "./city";

export type Vertex = readonly [number, number, number];
export type Point = readonly [number, number];
export const xy = ([x, y]: Point) => round1(x) + " " + round1(y);
export const line = (points: Point[]) => "M" + points.map(xy).join("L");
export const phase = (value: number, start = 0, end = 1) => {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
};

// Orthographic turn around the vertical axis, then elevation above the horizon.
// In drawing coordinates y grows downwards, z recedes into the scene.
export function camera(cx: number, cy: number, yaw: number, pitch: number, scale = 1, dx = 0, dy = 0) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw),
    h = Math.sin(pitch),
    v = Math.cos(pitch);
  const project = ([x, y, z]: Vertex): Point => [
    cx + dx + scale * ((x - cx) * c + z * s),
    cy + dy + scale * ((y - cy) * v + ((x - cx) * s - z * c) * h),
  ];
  function plane(depth: number, lift = 0) {
    const [x, y] = project([0, -lift, depth]);
    return "matrix(" + [scale * c, scale * s * h, 0, scale * v, x, y].join(" ") + ")";
  }
  return { project, plane };
}
