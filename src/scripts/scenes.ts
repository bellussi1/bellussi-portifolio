const scenes = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
const desktop = matchMedia("(min-width:64rem) and (min-height:681px) and (prefers-reduced-motion:no-preference)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const nav = [...document.querySelectorAll<HTMLAnchorElement>("[data-nav-target]")];
const root = document.documentElement;
const riverRoot = document.querySelector<HTMLElement>("[data-river]");
const riverSvg = riverRoot?.querySelector<SVGSVGElement>("svg");
const riverBed = riverRoot?.querySelector<SVGPathElement>("[data-river-bed]");
const riverCurrent = riverRoot?.querySelector<SVGPathElement>("[data-river-current]");
let frame = 0;
let invalid = true;
let ranges: { el: HTMLElement; start: number; span: number; last: number }[] = [];
let chapters: { link: HTMLAnchorElement; top: number }[] = [];
let active: HTMLAnchorElement | undefined;
let riverEnd = 0;
let riverDocTop = 0;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function smoothPath(points: [number, number][]) {
  if (points.length < 2) return "";
  let d = `M${points[0]![0].toFixed(1)} ${points[0]![1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]!;
    const p1 = points[i]!;
    const p2 = points[i + 1]!;
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

function measureRiver(main: HTMLElement) {
  if (!riverRoot || !riverSvg || !riverBed || !riverCurrent) return;
  const mainRect = main.getBoundingClientRect();
  const width = main.offsetWidth;
  const height = main.offsetHeight;
  const home = document.getElementById("home");
  const city = home?.querySelector<SVGSVGElement>(".city");
  if (!home || !city) return;

  const cityRect = city.getBoundingClientRect();
  const startX = clamp(cityRect.left + cityRect.width * 0.5 - mainRect.left, 12, width - 12);
  const startY = Math.max(0, home.getBoundingClientRect().bottom - mainRect.top);

  const contentWidth = Math.min(width * 0.88, 88 * 16);
  const gutterX =
    width >= 1024
      ? clamp(width / 2 + contentWidth / 2 + clamp(width * 0.028, 22, 44), 20, width - 20)
      : clamp(width * 0.03, 10, 16);

  const bend = width >= 1024 ? 128 : 44;
  const bendLead = width >= 1024 ? 44 : 16;
  const endY = Math.max(startY + bend + 120, height - 8);
  const points: [number, number][] = [
    [startX, startY],
    [startX, startY + bendLead],
    [gutterX, startY + bend],
  ];
  const span = endY - (startY + bend);
  const steps = Math.max(2, Math.round(span / 240));
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const y = startY + bend + span * t;
    const sway = Math.sin(t * Math.PI * 3.2) * (width >= 1024 ? 9 : 2.5);
    points.push([clamp(gutterX + sway, 6, width - 6), y]);
  }
  const d = smoothPath(points);
  riverSvg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  riverBed.setAttribute("d", d);
  riverCurrent.setAttribute("d", d);
  riverRoot.style.height = `${height}px`;
  riverEnd = endY;
  riverDocTop = mainRect.top + scrollY;
}

function measure() {
  const height = innerHeight;
  const end = root.scrollHeight - height;
  ranges = scenes.map((el) => {
    const pinned = el.hasAttribute("data-pin");
    const top = el.getBoundingClientRect().top + scrollY;
    const start = top - (pinned ? 0 : height * 0.88);
    const finish = Math.min(end, top + el.offsetHeight - height * (pinned ? 1 : 0.58));
    return { el, start, span: Math.max(1, finish - start), last: -1 };
  });
  chapters = nav
    .map((link) => ({
      link,
      top: (document.getElementById(link.hash.slice(1))?.getBoundingClientRect().top ?? Infinity) + scrollY,
    }))
    .sort((a, b) => a.top - b.top);
  const main = riverRoot?.parentElement;
  if (main) measureRiver(main);
  invalid = false;
}
function render() {
  frame = 0;
  if (invalid) measure();
  const y = scrollY;
  const end = root.scrollHeight - innerHeight;
  for (const range of ranges) {
    const p = desktop.matches ? Math.max(0, Math.min(1, (y - range.start) / range.span)) : 1;
    if (p === range.last) continue;
    range.last = p;
    range.el.style.setProperty("--p", p.toFixed(4));
    range.el.dispatchEvent(new CustomEvent("sceneprogress", { detail: p }));
  }
  if (riverRoot && riverEnd > 0) {
    const reveal = reducedMotion.matches ? 1 : clamp((y + innerHeight * 0.92 - riverDocTop) / riverEnd, 0, 1);
    riverRoot.style.setProperty("--river", reveal.toFixed(4));
  }
  const next = chapters.filter((c) => c.top <= y + innerHeight * 0.36 || y >= end - 1).pop()?.link;
  if (next !== active) {
    active?.removeAttribute("aria-current");
    active = next;
    active?.setAttribute("aria-current", "location");
  }
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(render);
}
function refresh() {
  invalid = true;
  schedule();
}
function configure() {
  root.classList.toggle("scroll-scenes", desktop.matches);
  refresh();
}
new ResizeObserver(refresh).observe(document.body);
desktop.addEventListener("change", configure);
reducedMotion.addEventListener("change", refresh);
window.addEventListener("resize", refresh);
window.addEventListener("pageshow", refresh);
window.addEventListener("load", refresh);
window.addEventListener("scroll", schedule, { passive: true });
configure();
