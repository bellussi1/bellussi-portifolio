import { range } from "./city";
import { camera, line, phase, type Vertex, xy } from "./projection";

export type Span = "rear" | "front";
type Curve = readonly [Vertex, Vertex, Vertex, Vertex];

// Crossing alignments, expressed in the same coordinates as the X-shaped mast.
const spans: Record<Span, Curve> = {
  rear: [
    [-25, 293, 225],
    [364, 262, 170],
    [963, 395, -45],
    [1465, 435, -220],
  ],
  front: [
    [-25, 465, -210],
    [402, 513, -120],
    [986, 426, 95],
    [1465, 208, 310],
  ],
};

function anchor([p, a, b, q]: Curve, t: number): Vertex {
  const u = 1 - t;
  const axis = (k: 0 | 1 | 2) => u ** 3 * p[k] + 3 * u * u * t * a[k] + 3 * u * t * t * b[k] + t ** 3 * q[k];
  return [axis(0), axis(1), axis(2)];
}

export function bridgeView(progress: number) {
  const turn = phase(progress, 0, 0.93);
  const split = phase(progress, 0.24, 1);
  const { project, plane } = camera(790, 474, 0.68 * turn, 0.123 * turn, 1 - 0.134 * turn, 0, -54 * turn);
  function span(name: Span) {
    const rear = name === "rear";
    const direction = rear ? 1 : -1;
    const curve = spans[name];
    const gap = direction * split * 144;
    const mastZ = direction * 18;
    function road([x, y, z]: Vertex, edge = 0): Vertex {
      // Extend the approach roads beyond the frame as the camera turns.
      const approach = (x - 720) / 745;
      return [x + approach * turn * (rear ? 840 : 382), y - split * (rear ? 4 : 18), z + gap + edge];
    }
    function ribbon(edge: number, reverse = false) {
      const points = curve.map((v) => xy(project(road(v, edge))));
      if (reverse) points.reverse();
      return points[0] + "C" + points.slice(1).join(" ");
    }
    const deck = "M" + ribbon(0);
    const lift = phase(progress, rear ? 0.28 : 0.42, rear ? 0.84 : 1);
    const offset = lift * (rear ? 42 : 62);
    const separation = offset + split * (rear ? 25 : 34);
    // The lower flange recedes under the steel lattice, independent of the asphalt.
    const flange = "M" + ribbon(54) + "L" + ribbon(0, true) + "Z";
    const guides: string[] = [];
    const braces = range(36)
      .map((i) => {
        const a = anchor(curve, i / 36),
          b = anchor(curve, (i + 1) / 36);
        const [x, y] = project(road(a));
        const [u, v] = project(road(b));
        if (i % 3 === 0)
          guides.push(
            line([
              [x, y + 8],
              [x, y + offset],
            ]),
          );
        return line([
          [x, y + offset],
          [x, y + separation],
          [u, v + offset],
        ]);
      })
      .join("");

    const surface = "M" + ribbon(74) + "L" + ribbon(0, true) + "Z";
    const shoes: string[] = [];
    const stays = range(rear ? 15 : 16).map((i) => {
      const top = project(rear ? [911 - i * 3.1, 55 + i * 6.8, mastZ] : [697 + i * 3, 63 + i * 7.1, mastZ]);
      const cable = (t: number) => {
        const foot = project(road(anchor(curve, t)));
        shoes.push("M" + xy(foot) + "l-3 4h7l-2-6Z");
        return line([top, foot]);
      };
      return {
        low: cable(rear ? 0.045 + i * 0.028 : 0.04 + i * 0.023),
        high: cable(rear ? 0.99 - i * 0.022 : 0.96 - i * 0.021),
        delay: (rear ? 370 + i * 23 : 515 + i * 24) + "ms",
      };
    });
    return {
      mast: plane(mastZ),
      deck,
      separation,
      offset,
      flange,
      guides: guides.join(""),
      braces,
      surface,
      lane: "M" + ribbon(37),
      shoes: shoes.join(""),
      stays,
    };
  }
  return { rear: span("rear"), front: span("front"), base: plane(0) };
}
