import { cityPrism, cityWindows, range } from "./city";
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
  const turn = phase(progress, 0.04, 0.87);
  const split = phase(progress, 0.08, 0.51);
  const { project, plane } = camera(
    790,
    474,
    0.98 * turn,
    0.05 * turn + 0.1 * split,
    1 - 0.135 * turn - 0.04 * split,
    0,
    -54 * turn + 5 * split,
  );
  function span(name: Span) {
    const rear = name === "rear";
    const direction = rear ? 1 : -1;
    const curve = spans[name];
    const open = phase(progress, rear ? 0.08 : 0.19, rear ? 0.46 : 0.56);
    const gap = direction * open * 155;
    const mastZ = direction * 18;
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
    const lift = phase(progress, rear ? 0.16 : 0.28, rear ? 0.52 : 0.62);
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
export function bridgeSvg() {
  const { rear, front } = bridgeView(0);
  const skyline = [
    [5, 28, 70],
    [46, 45, 91],
    [96, 28, 54],
    [147, 61, 111],
    [218, 38, 75],
    [271, 37, 97],
    [316, 58, 151],
    [384, 35, 105],
    [432, 54, 128],
    [496, 37, 64],
    [560, 31, 92],
    [596, 52, 117],
    [1250, 52, 131],
    [1325, 37, 92],
    [1381, 46, 166],
  ].map(([x, w, h]) => ({ ...cityPrism(x!, 371, w!, h!, 17), windows: cityWindows(x!, 371 - h!, w!, h!, 6) }));
  const stays = (side: typeof rear) =>
    side.stays
      .map(
        ({ low, high, delay }) =>
          `<g style="--stay-delay:${delay}"><path class="bridge-cable" d="${low}" pathLength="1" stroke-width="1" vector-effect="non-scaling-stroke"/><path class="bridge-cable" d="${high}" pathLength="1" stroke-width="1" vector-effect="non-scaling-stroke"/></g>`,
      )
      .join("");
  const deck = (name: Span, side: typeof rear) => {
    const rear = name === "rear";
    return `<g data-bridge-deck="${name}"><g class="deck-frame" opacity="0"><path d="${side.flange}" class="deck-flange" fill="var(--concrete-dark)" stroke="var(--concrete-light)" stroke-width="1.3"/><path d="${side.guides}" class="deck-guides" stroke="var(--accent)" stroke-dasharray="7 5" stroke-width="1.6"/><path d="${side.deck}" class="deck-rail" stroke="var(--concrete-light)" stroke-width="3"/><path d="${side.braces}" class="deck-braces" stroke="var(--muted)" stroke-width="2.4"/><path d="${side.deck}" class="deck-beam" stroke="var(--concrete-light)" stroke-width="6"/></g><path d="${side.deck}" class="deck-casing${rear ? " rear-casing" : ""}" stroke="${rear ? "var(--muted)" : "var(--ink)"}" stroke-width="${rear ? 21 : 24}"/><path d="${side.deck}" class="deck-surface${rear ? " rear-surface" : ""}" stroke="var(--concrete-dark)" stroke-width="${rear ? 16 : 19}"/><path class="deck-top" d="${side.surface}" fill="var(--face)" stroke="var(--concrete-light)" stroke-width="1.5"/><path class="deck-parapet" d="${side.parapet}" stroke="var(--concrete-light)" stroke-width="3"/><path d="${side.lane}" class="deck-lane" stroke="var(--ink)" stroke-width="1" stroke-dasharray="14 9" opacity=".56"/><path d="${side.shoes}" class="shoes" fill="var(--window)" stroke="var(--concrete-dark)" stroke-width="1"/></g>`;
  };
  const river = Array.from(
    { length: 26 },
    (_, i) =>
      `<path d="M${1030 - ((i * 23) % 72)} ${394 + i * 5}h${45 + ((i * 41) % 98)}m13 0h${(i % 5) + 5}" stroke="var(--red)" stroke-width="2" opacity="${0.37 - 0.009 * i}"/>`,
  ).join("");
  return `<svg class="bridge-plate" viewBox="0 0 1440 540" aria-hidden="true" focusable="false" fill="none">
<defs><linearGradient id="closing-horizon" x1="0" x2="0" y1="0" y2="1"><stop stop-color="var(--face)" stop-opacity="0"/><stop offset="1" stop-color="var(--face)" stop-opacity=".65"/></linearGradient><linearGradient id="closing-concrete" x1="0" x2="1" y1="0" y2="1"><stop stop-color="var(--concrete-light)"/><stop offset="1" stop-color="var(--concrete-dark)"/></linearGradient><linearGradient id="closing-front-stay" x1="0" x2="0" y1="0" y2="1"><stop stop-color="var(--stay-light)"/><stop offset="1" stop-color="var(--stay-shadow)"/></linearGradient></defs>
<circle cx="1057" cy="151" r="105" class="dusk" fill="var(--red)" opacity=".48"/><path d="M0 371H1440V526H0Z" fill="url(#closing-horizon)"/>
<g class="skyline" stroke="var(--line)" opacity=".68">${skyline
    .map(
      (tower) =>
        `<g><path d="${tower.front}" fill="var(--paper)"/><path d="${tower.side}" fill="var(--face)"/><path d="${tower.top}" fill="var(--face)"/><path d="${tower.windows}" stroke="var(--muted)" stroke-width=".55" opacity=".55"/></g>`,
    )
    .join("")}</g>
<path d="M0 371H1440M0 386H1440" class="banks" stroke="var(--line)"/><g class="river"><path d="M0 390H1440V536H0Z" fill="var(--blue)" opacity=".055"/>${river}<path d="M0 413h276m32 0h121m830 36h181M0 484h91m82 18h280m40 0h99m316 20h215m91-14h226M0 527h320" stroke="var(--muted)" opacity=".33"/></g>
<path class="concrete-shade" d="${rear.side}" fill="var(--concrete-dark)" stroke="var(--muted)" stroke-width="1.15"/><g data-bridge-mast><path class="concrete-face" d="M666 477 832 39l17-10-136 448Z" fill="url(#closing-concrete)" stroke="var(--concrete-light)" stroke-width="1.2"/><path class="mast-edge" d="M679 473 837 42" stroke="var(--ink)" stroke-width=".8" opacity=".65"/><path d="M824 73 838 34M815 99l-16 46" class="mast-edge" stroke="var(--ink)" stroke-width=".8" opacity=".65"/><circle cx="848" cy="29" r="2.7" fill="var(--accent)"/></g>
${deck("rear", rear)}<g class="rear-stays" stroke="var(--stay-shadow)">${stays(rear)}</g>
<path class="concrete-shade" d="${front.side}" fill="var(--concrete-dark)" stroke="var(--muted)" stroke-width="1.15"/><g data-bridge-mast><path class="concrete-face" d="M730 29l18 10 166 438h-47Z" fill="url(#closing-concrete)" stroke="var(--concrete-light)" stroke-width="1.2"/><path class="mast-edge" d="M736 40 879 472" stroke="var(--ink)" stroke-width=".8" opacity=".65"/><path class="mast-edge" d="M746 46 784 151M853 359l39 111" stroke="var(--ink)" stroke-width=".8" opacity=".65"/><circle cx="731" cy="29" r="2.7" fill="var(--accent)"/></g>
<g data-bridge-base><path d="M661 477h256l17 22H643Z" fill="var(--face)" stroke="var(--muted)"/><path d="M643 499h291v9H643Z" fill="var(--concrete-dark)"/></g>
${deck("front", front)}<g class="front-stays" stroke="url(#closing-front-stay)">${stays(front)}</g>
<path class="flow" data-bridge-completion d="${front.deck}" pathLength="1" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" stroke-dasharray="0.041 1" stroke-dashoffset="-0.92" opacity="0"/>
</svg>`;
}
