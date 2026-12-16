export const CITY_DEPTH = 43 / 72;

export const cityDepth = (dx: number) => +(dx * CITY_DEPTH).toFixed(2);

export const round1 = (value: number) => +value.toFixed(1);

export const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export interface CityPrism {
  front: string;
  side: string;
  top: string;
  x: number;
  y: number;
  w: number;
  h: number;
  d: number;
  dd: number;
}

export function cityPrism(x: number, y: number, width: number, height: number, d: number): CityPrism {
  const dd = cityDepth(d);
  const x0 = round1(x);
  const x1 = round1(x + width);
  const y0 = round1(y);
  const yt = round1(y - height);
  const bx0 = round1(x + d);
  const bx1 = round1(x + width + d);
  const byt = round1(y - height - dd);
  const byb = round1(y - dd);
  return {
    x,
    y,
    w: width,
    h: height,
    d,
    dd,
    front: `M${x0} ${yt}H${x1}V${y0}H${x0}Z`,
    side: `M${x1} ${yt}L${bx1} ${byt}V${byb}L${x1} ${y0}Z`,
    top: `M${x0} ${yt}H${x1}L${bx1} ${byt}H${bx0}Z`,
  };
}

export function cityWindows(x: number, top: number, width: number, height: number, step = 9) {
  const rows = Math.floor(height / step);
  return range(rows)
    .map((i) => `M${round1(x)} ${round1(top + (i + 1) * step)}H${round1(x + width)}`)
    .join("");
}

export function citySideLines(x: number, top: number, width: number, height: number, d: number, step = 9) {
  const dd = cityDepth(d);
  const rows = Math.floor(height / step);
  return range(rows)
    .map((i) => `M${round1(x + width)} ${round1(top + (i + 1) * step)}l${d} ${-dd}`)
    .join("");
}
