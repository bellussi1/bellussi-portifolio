import { range } from "./city";
import { camera, line, phase, type Vertex, xy } from "./projection";

export type Span = "rear" | "front";
type Curve = readonly [Vertex, Vertex, Vertex, Vertex];

// Crossing alignments, expressed in the same coordinates as the X-shaped mast.
const spans: Record<Span, Curve> = {
  rear: [
    [-25, 366, 225],
    [364, 323, 170],
    [963, 398, -45],
    [1465, 455, -220],
  ],
  front: [
    [-25, 465, -210],
    [402, 478, -120],
    [986, 440, 95],
    [1465, 310, 310],
  ],
};

function anchor([p, a, b, q]: Curve, t: number): Vertex {
  const u = 1 - t;
  const axis = (k: 0 | 1 | 2) => u ** 3 * p[k] + 3 * u * u * t * a[k] + 3 * u * t * t * b[k] + t ** 3 * q[k];
  return [axis(0), axis(1), axis(2)];
}

export function bridgeView(progress: number) {
  const turn = phase(progress, 0.04, 0.76);
  // Expose the structure during the turn, then land on the assembled silhouette.
  const join = phase(progress, 0.75, 1);
  const split = phase(progress, 0.08, 0.51) * (1 - join);
  const { project, plane } = camera(
    790,
    474,
    0.98 * turn - 0.29 * join,
    0.05 * turn + 0.1 * split,
    1 - 0.135 * turn - 0.04 * split,
    0,
    -54 * turn + 5 * split,
  );
  function span(name: Span) {
    const rear = name === "rear";
    const direction = rear ? 1 : -1;
    const curve = spans[name];
    const open = phase(progress, rear ? 0.08 : 0.19, rear ? 0.46 : 0.56) * (1 - join);
    const gap = direction * open * 155;
    const mastZ = direction * (18 - 12 * join);
    function road([x, y, z]: Vertex, edge = 0): Vertex {
      // Extend the approach roads beyond the frame as the camera turns.
      const approach = (x - 720) / 745;
      return [
        x + approach * turn * (rear ? 802 + 930 * split : 356 + 350 * split),
        y - open * (rear ? 49 : 14),
        z + gap + edge,
      ];
    }
    function ribbon(edge: number, reverse = false) {
      const points = curve.map((v) => xy(project(road(v, edge))));
      if (reverse) points.reverse();
      return points[0] + "C" + points.slice(1).join(" ");
    }
    const deck = "M" + ribbon(0);
    const lift = phase(progress, rear ? 0.16 : 0.28, rear ? 0.52 : 0.62) * (1 - join);
    const offset = lift * (rear ? 38 : 64);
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
    // Two edges per deck, with 18 anchor levels and two fans per edge.
    // https://prefeitura.sp.gov.br/web/comunicacao/w/noticias/125744
    const stays = range(36).map((index) => {
      const level = Math.floor(index / 2);
      const far = index % 2 === 0;
      const y = 54 + level * 5.65;
      const axis = rear ? 841 - (y - 32) * 0.338 : 739 + (y - 32) * 0.338;
      const top = project([axis + (far ? 4 : -4), y, mastZ]);
      const cable = (t: number) => {
        const foot = project(road(anchor(curve, t), far ? 74 : 0));
        if (!far) shoes.push("M" + xy(foot) + "l-2 3h5l-1-5Z");
        return line([top, foot]);
      };
      // Keep the cable fans on the main span as the approach roads extend.
      const inset = level * 0.019 + (far ? 0.006 : 0);
      const shorten = (rear ? 0.14 : 0.074) * split * turn * (1 - level / 19);
      return {
        low: cable((rear ? 0.12 : 0.105) + inset + shorten),
        high: cable((rear ? 0.923 : 0.932) - inset - shorten),
        delay: (rear ? 350 : 490) + level * 21 + (far ? 0 : 30) + "ms",
      };
    });
    const crown = rear ? 849 : 748;
    const foot = rear ? 713 : 914;
    const tip = rear ? 29 : 39;
    return {
      mast: plane(mastZ),
      // Reveal the longitudinal concrete face as the camera passes the pylon.
      side:
        line([
          project([crown, tip, mastZ]),
          project([crown, tip, mastZ + 24]),
          project([foot, 477, mastZ + 36]),
          project([foot, 477, mastZ]),
        ]) + "Z",
      deck,
      separation,
      offset,
      flange,
      guides: guides.join(""),
      braces,
      surface,
      parapet: "M" + ribbon(74),
      lane: "M" + ribbon(37),
      shoes: shoes.join(""),
      stays,
    };
  }
  return { rear: span("rear"), front: span("front"), base: plane(0) };
}
