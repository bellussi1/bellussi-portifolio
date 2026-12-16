const scenes = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
const desktop = matchMedia("(min-width:64rem) and (min-height:681px) and (prefers-reduced-motion:no-preference)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const nav = [...document.querySelectorAll<HTMLAnchorElement>("[data-nav-target]")];
const root = document.documentElement;
let frame = 0;
let invalid = true;
let ranges: { el: HTMLElement; start: number; span: number; last: number }[] = [];
let chapters: { id: string; top: number }[] = [];
let active: string | undefined;
let chapterOffset = 104;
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
  const ids = new Set(nav.map((link) => link.hash.slice(1)));
  chapters = [...ids]
    .flatMap((id) => {
      const target = document.getElementById(id);
      return target ? [{ id, top: target.getBoundingClientRect().top + scrollY }] : [];
    })
    .sort((a, b) => a.top - b.top);
  const firstSection = document.getElementById("atlas");
  const anchorOffset = firstSection ? Number.parseFloat(getComputedStyle(firstSection).scrollMarginTop) : 0;
  chapterOffset = Math.max(anchorOffset || 0, 56) + 12;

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
new ResizeObserver(refresh).observe(document.body);
desktop.addEventListener("change", configure);
reducedMotion.addEventListener("change", refresh);
window.addEventListener("resize", refresh);
window.addEventListener("pageshow", refresh);
window.addEventListener("hashchange", schedule);
window.addEventListener("load", refresh);
window.addEventListener("scroll", schedule, { passive: true });
configure();
