const scenes = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
const desktop = matchMedia("(min-width:64rem) and (min-height:681px) and (prefers-reduced-motion:no-preference)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const nav = [...document.querySelectorAll<HTMLAnchorElement>("[data-nav-target]")];
const root = document.documentElement;
let frame = 0;
let invalid = true;
let ranges: { el: HTMLElement; start: number; span: number; last: number }[] = [];
let chapters: { link: HTMLAnchorElement; top: number }[] = [];
let active: HTMLAnchorElement | undefined;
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
