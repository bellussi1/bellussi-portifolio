import { range } from "../lib/city";
import { camera, line, phase, type Vertex } from "../lib/projection";

export function stationModel(svg: SVGSVGElement) {
  const facade = svg.querySelector<SVGGElement>("[data-luz-front]")!;
  const dome = svg.querySelector<SVGGElement>("[data-luz-dome]")!;
  const pins = svg.querySelector<SVGPathElement>("[data-luz-pins]")!;
  const roofs = svg.querySelector<SVGGElement>("[data-luz-roofs]")!;
  const hall = svg.querySelector<SVGGElement>("[data-luz-hall]")!;
  const light = svg.querySelector("#luz-skylight")!;
  const surfaces = [...hall.querySelectorAll("path")];
  let previous = -1;
  return (progress: number) => {
    const t = Math.round(progress * 500) / 500;
    if (previous === t) return;
    previous = t;
    if (!t) {
      facade.removeAttribute("transform");
      dome.removeAttribute("transform");
      pins.setAttribute("visibility", "hidden");
      roofs.removeAttribute("transform");
      hall.setAttribute("visibility", "hidden");
      return;
    }
    const turn = phase(t, 0.14, 0.96);
    const open = phase(t, 0.21, 0.78);
    const pull = phase(t, 0.52, 1);
    const front = -116 * pull;
    const lift = 56 * open;
    const rearRise = 65 * open;
    const frontRise = 48 * phase(t, 0.36, 0.88);
    const depth = 226 * turn;
    const { project, plane } = camera(360, 224, 0.874 * turn, 0.19 * turn, 1 - 0.3 * turn, -30 * turn, -43 * turn);
    facade.setAttribute("transform", plane(front));
    // The mansards inherit the camera from the facade. Move only along its local vertical axis.
    roofs.setAttribute("transform", "translate(0 " + -lift + ")");
    const crown = phase(t, 0.46, 0.94);
    dome.setAttribute("transform", "translate(0 " + -34 * crown + ")");
    pins.setAttribute("d", "M384 41v" + -34 * crown + "M420 41v" + -34 * crown);
    pins.setAttribute("visibility", crown ? "visible" : "hidden");
    hall.removeAttribute("visibility");
    light.setAttribute("gradientTransform", "translate(" + -280 * turn + " 0)");
    const draw = (...vertices: Vertex[]) => line(vertices.map(project));
    const row = (y: number, z: number) => draw([46, y, z], [664, y, z]);
    const posts = range(18).map((i) => 46 + (i * 618) / 17);
    const side = (x: number): Vertex[] => [
      [x, 151, 0],
      [x, 112, depth / 2],
      [x, 151, depth],
    ];
    // Split the glass vault along its ridge. The two leaves pivot about the eaves.
    const tilt = 0.09 * pull;
    const inset = (depth / 2) * Math.cos(tilt) - 39 * Math.sin(tilt);
    const ridge = 151 - 39 * Math.cos(tilt) - (depth / 2) * Math.sin(tilt);
    function leaf(z: number, sign: number) {
      const tip = z + sign * inset;
      const rise = sign < 0 ? rearRise : frontRise;
      const eave = 151 - rise;
      const crest = ridge - rise;
      const face = draw([46, eave, z], [664, eave, z], [664, crest, tip], [46, crest, tip]) + "Z";
      const glazing =
        posts.map((x) => draw([x, eave, z], [x, crest, tip])).join("") + row((eave + crest) / 2, (z + tip) / 2);
      return [face, glazing];
    }
    const layers = [
      draw([46, 222, 0], [664, 222, 0], [664, 222, depth], [46, 222, depth]) + "Z",
      [35, 48, 111, 124, 162, 175].map((z) => row(220, z * turn)).join(""),
      draw([46, 151, depth], [664, 151, depth], [664, 222, depth], [46, 222, depth]) + "Z",
      draw([46, 151, 0], [664, 151, 0], [664, 151, depth], [46, 151, depth]) + "Z",
      posts.map((x) => draw([x, 222, depth], ...side(x).reverse(), [x, 222, 0])).join("") + row(112, depth / 2),
      posts.map((x) => draw([x, 151, 0], [x, 151, depth])).join("") + row(151, depth),
      range(8)
        .map((i) => {
          const a = (i / 8) * depth,
            b = ((i + 1) / 8) * depth;
          return draw([664, 151, a], [664, 216, b], [664, 151, b]);
        })
        .join(""),
      ...leaf(depth, -1),
      ...leaf(0, 1),
      [51, 116, 275, 356, 628, 669]
        .map((x) => {
          const y = (x > 600 ? 160 : 141) + 0.028 * x - 10; // Original street plate slope.
          return draw([x, y, front], [x, y - lift, front]);
        })
        .join(""),
      [46, 252, 456, 664]
        .map(
          (x) =>
            draw([x, 222, front], [x, 222, 0], [x, 151, 0], [x, 151 - frontRise, 0]) +
            draw([x, 151, depth], [x, 151 - rearRise, depth]),
        )
        .join(""),
    ];
    surfaces.forEach((el, i) => el.setAttribute("d", layers[i]!));
    hall.setAttribute("opacity", String(phase(t, 0, 0.32)));
  };
}
