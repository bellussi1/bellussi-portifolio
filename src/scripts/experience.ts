import { stationModel } from "./station-model";

const experience = document.querySelector<HTMLElement>("#experience");
const wayfinding = experience?.querySelector<HTMLElement>("[data-experience-wayfinding]");
const illustration = wayfinding?.querySelector<SVGSVGElement>(".luz");

if (experience && wayfinding && illustration) {
  const pose = stationModel(illustration);
  const animate = matchMedia("(prefers-reduced-motion: no-preference)");
  const links = [...wayfinding.querySelectorAll<HTMLAnchorElement>("[data-station]")];
  const stops = [...experience.querySelectorAll<HTMLElement>("[data-experience-stop]")];
  const articles = [...experience.querySelectorAll<HTMLElement>(".career-content")];
  const motion = matchMedia("(min-width: 62em) and (min-height: 46em) and (prefers-reduced-motion: no-preference)");
  const sticky = matchMedia("(min-width: 62em) and (min-height: 46em)");
  const masthead = document.querySelector<HTMLElement>(".masthead");
  let near = false;
  let frame = 0;
  let current = -1;
  let mastheadHeight = 56;
  let stopTops: number[] = [];
  let illustrationTop = 0;
  let stickyTop = 0;

  function setup() {
    if (!wayfinding || !stops[0] || !illustration) return;
    mastheadHeight = masthead?.offsetHeight ?? 56;
    stopTops = stops.map((stop) => stop.getBoundingClientRect().top + scrollY);
    illustrationTop = illustration.getBoundingClientRect().top + scrollY;
    stickyTop = parseFloat(getComputedStyle(wayfinding).top) || 0;
    const inset = parseFloat(getComputedStyle(stops[0]).scrollMarginTop) || 0;
    const fits = wayfinding.offsetHeight + inset + 24 < innerHeight;
    const canHold = articles.map((article) => article.offsetHeight + inset + 24 < innerHeight);
    wayfinding.toggleAttribute("data-sticky", sticky.matches && fits);
    stops.forEach((stop, i) => stop.toggleAttribute("data-hold", animate.matches && canHold[i]));
    schedule();
  }

  function render() {
    frame = 0;
    if (!illustration || !stops[0] || !stops.at(-1)) return;
    const inset = mastheadHeight + 24;
    const y = scrollY;
    const tops = stopTops.map((top) => top - y);
    const readingLine = Math.max(inset + 3, innerHeight * 0.28);
    const next = near
      ? Math.max(
          0,
          tops.findLastIndex((top) => top <= readingLine),
        )
      : -1;

    if (current !== next) {
      if (current >= 0) {
        links[current]?.removeAttribute("aria-current");
        stops[current]?.removeAttribute("data-active");
      }
      if (next >= 0) {
        links[next]?.setAttribute("aria-current", "location");
        stops[next]?.setAttribute("data-active", "");
      }
      current = next;
    }

    const pinned = motion.matches && wayfinding?.hasAttribute("data-sticky") && tops.length > 1;
    if (near && animate.matches) {
      const rectTop = wayfinding?.hasAttribute("data-sticky")
        ? Math.max(stickyTop, illustrationTop - y)
        : illustrationTop - y;
      const entry = (innerHeight - rectTop) / (innerHeight * 0.8);
      const journey = (readingLine - tops[0]!) / Math.max(1, tops.at(-1)! - tops[0]!);
      pose(Math.max(0, Math.min(1, pinned ? Math.max(entry * 0.38, 0.38 + journey * 0.62) : entry)));
    } else pose(0);
    if (near && pinned) {
      const start = tops[0]!;
      const end = tops.at(-1)!;
      const journey = Math.max(1, end - start);
      const progress = Math.max(0, Math.min(1, (readingLine - start) / journey)).toFixed(3);
      if (illustration.style.getPropertyValue("--train-progress") !== progress) {
        illustration.style.setProperty("--train-progress", progress);
      }
    } else {
      illustration.style.removeProperty("--train-progress");
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  const visibility = new IntersectionObserver(([entry]) => {
    near = entry?.isIntersecting ?? false;
    schedule();
  });
  visibility.observe(experience);

  const sizing = new ResizeObserver(setup);
  sizing.observe(document.body);
  sizing.observe(wayfinding);
  articles.forEach((article) => sizing.observe(article));
  if (masthead) sizing.observe(masthead);
  window.addEventListener("resize", setup);
  window.addEventListener("pageshow", setup);
  window.addEventListener("hashchange", schedule);
  window.addEventListener(
    "scroll",
    () => {
      if (near) schedule();
    },
    { passive: true },
  );
  motion.addEventListener("change", setup);
  animate.addEventListener("change", setup);
  setup();

  for (const [index, link] of links.entries()) {
    link.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const step = ["ArrowDown", "ArrowRight"].includes(event.key)
        ? 1
        : ["ArrowUp", "ArrowLeft"].includes(event.key)
          ? -1
          : 0;
      if (!step) return;
      const next = links[(index + step + links.length) % links.length];
      if (!next) return;
      event.preventDefault();
      next.focus();
    });
  }
}
