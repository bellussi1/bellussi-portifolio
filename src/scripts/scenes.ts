const scenes = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
const desktop = matchMedia("(min-width:64rem) and (min-height:681px) and (prefers-reduced-motion:no-preference)");
const tablet = matchMedia("(min-width:48rem) and (min-height:600px) and (prefers-reduced-motion:no-preference)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const nav = [...document.querySelectorAll<HTMLAnchorElement>("[data-nav-target]")];
const root = document.documentElement;
const masthead = document.querySelector<HTMLElement>(".masthead");
const hero = document.querySelector<HTMLElement>("#home");
const caption = hero?.querySelector<HTMLElement>(".caption");
const drawing = hero?.querySelector<HTMLElement>(".drawing");
const city = drawing?.querySelector<SVGSVGElement>(".city");
const roofLayer = city?.querySelector<SVGGElement>("[data-roof]");
const upperLayer = city?.querySelector<SVGGElement>(".upper");
const guides = city?.querySelector<SVGPathElement>(".guides");
const cladding = [...(city?.querySelectorAll<SVGGElement>("[data-cladding]") ?? [])];
const labels = [drawing?.querySelector<HTMLElement>(".legend"), city?.querySelector<SVGGElement>(".annotations")];
let frame = 0;
let invalid = true;
let ranges: { el: HTMLElement; start: number; span: number; last: number }[] = [];
let chapters: { id: string; top: number }[] = [];
let active: string | undefined;
let chapterOffset = 0;
let mastheadHeight = 0;
let scrollEnd = 0;
function measure() {
  const height = innerHeight;
  const currentMastheadHeight = masthead?.getBoundingClientRect().height ?? 0;
  if (currentMastheadHeight > 0 && currentMastheadHeight !== mastheadHeight) {
    mastheadHeight = currentMastheadHeight;
    root.style.setProperty("--masthead-height", mastheadHeight + "px");
  }
  // No extra scroll space at large text sizes or if the controls cannot fit.
  hero?.toggleAttribute("data-tour", desktop.matches && !!caption && caption.offsetHeight + 40 < height);
  const end = root.scrollHeight - height;
  scrollEnd = end;
  ranges = scenes.map((el) => {
    const pinned = el.hasAttribute("data-pin");
    const top = el.getBoundingClientRect().top + scrollY;
    const start = top - (pinned ? 0 : height * 0.88);
    const finish = Math.min(end, top + el.offsetHeight - height * (pinned ? 1 : 0.58));
    return { el, start, span: Math.max(1, finish - start), last: -1 };
  });
  const ids = new Set(nav.map((link) => link.hash.slice(1)));
  chapters = [...ids]
    .flatMap((id) => {
      const target = document.getElementById(id);
      return target ? [{ id, top: target.getBoundingClientRect().top + scrollY }] : [];
    })
    .sort((a, b) => a.top - b.top);
  const firstSection = document.getElementById("atlas");
  const anchorOffset = firstSection ? Number.parseFloat(getComputedStyle(firstSection).scrollMarginTop) : 0;
  chapterOffset = Math.max(anchorOffset || 0, mastheadHeight) + 12;

  invalid = false;
}
// Distances are in viewport heights, independent of the reading runway.
function phase(distance: number, from: number, to: number) {
  const t = Math.max(0, Math.min(1, (distance - from) / (to - from)));
  return t * t * (3 - 2 * t);
}
function write(node: HTMLElement | SVGElement | undefined | null, key: string, value: string) {
  if (node && node.style.getPropertyValue(key) !== value) node.style.setProperty(key, value);
}
function renderHero(el: HTMLElement, distance: number) {
  const d = el.hasAttribute("data-tour") ? distance / innerHeight : 0;
  el.toggleAttribute("data-show-roof", d > 0.055);
  el.toggleAttribute("data-show-rooms", d > 0.38);
  el.toggleAttribute("data-unclad", d >= 0.89);
  el.toggleAttribute("data-annotated", d > 0.96);
  // Parallax starts with the first nudge. All phases are positions, not a
  // second easing loop layered on top of browser wheel/trackpad scrolling.
  const roofProgress = Math.min(1, d / 0.63);
  const lift = roofProgress * (2 - roofProgress);
  const section = phase(d, 0.6, 1.18);
  const aperture = phase(d, 0.38, 0.89);
  const opacity = phase(d, 0.96, 1.24).toFixed(3);

  // Scope changes to their consuming layers. In particular, the hero
  // doesn't need an inherited --p tick once the drawing is open.
  write(city, "--turn", phase(d, 0, 1.23).toFixed(3));
  write(roofLayer, "--unseal", lift.toFixed(3));
  write(guides, "--unseal", lift.toFixed(3));
  write(upperLayer, "--section", section.toFixed(3));
  for (const panel of cladding) {
    write(
      panel,
      "clip-path",
      aperture > 0 && aperture < 1 ? `inset(0 0 ${(100 * aperture).toFixed(1)}% 0) fill-box` : "none",
    );
  }
  for (const label of labels) write(label, "opacity", opacity);
  write(drawing, "--handoff", phase(d, 1.9, 2.19).toFixed(3));
}
function render() {
  frame = 0;
  if (invalid) measure();
  const y = scrollY;
  const end = scrollEnd;
  for (const range of ranges) {
    const p = reducedMotion.matches ? 1 : Math.max(0, Math.min(1, (y - range.start) / range.span));
    if (p === range.last) continue;
    range.last = p;
    if (range.el === hero) {
      if (desktop.matches) {
        renderHero(hero, p * range.span);
      } else if (!reducedMotion.matches) {
        hero?.removeAttribute("data-show-rooms");
        hero?.removeAttribute("data-unclad");
        hero?.removeAttribute("data-annotated");
        const isTablet = tablet.matches;
        hero?.toggleAttribute("data-show-roof", p > 0.08);
        write(city, "--turn", (isTablet ? p * 0.85 : 0).toFixed(3));
        write(roofLayer, "--unseal", (p * (isTablet ? 0.72 : 0.52)).toFixed(3));
        write(guides, "--unseal", (p * (isTablet ? 0.72 : 0.52)).toFixed(3));
        write(upperLayer, "--section", (p * (isTablet ? 0.65 : 0.42)).toFixed(3));
      } else {
        renderHero(hero, 0);
      }
      continue;
    }
    range.el.style.setProperty("--p", p.toFixed(4));
    range.el.dispatchEvent(new CustomEvent("sceneprogress", { detail: p }));
  }
  const next = chapters.findLast((chapter) => chapter.top <= y + chapterOffset || y >= end - 1)?.id;
  if (next !== active) {
    active = next;
    for (const link of nav) {
      if (link.hash === "#" + active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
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
const observer = new ResizeObserver(refresh);
observer.observe(document.body);
if (masthead) observer.observe(masthead, { box: "border-box" });
if (caption) observer.observe(caption);
desktop.addEventListener("change", configure);
tablet.addEventListener("change", refresh);
reducedMotion.addEventListener("change", refresh);
window.addEventListener("resize", refresh);
window.addEventListener("pageshow", refresh);
window.addEventListener("hashchange", schedule);
window.addEventListener("load", refresh);
window.addEventListener("scroll", schedule, { passive: true });
configure();
