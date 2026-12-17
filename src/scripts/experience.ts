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
  const sticky = matchMedia("(min-width: 62em) and (min-height: 46em)");
  const masthead = document.querySelector<HTMLElement>(".masthead");
  let near = false;
  let frame = 0;
  let current = -1;
  let mastheadHeight = 56;
  let stopTops: number[] = [];
  let illustrationTop = 0;
  let stickyTop = 0;
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };
  function setup() {
    mastheadHeight = masthead?.offsetHeight ?? 56;
    stopTops = stops.map((stop) => stop.getBoundingClientRect().top + scrollY);
    illustrationTop = illustration!.getBoundingClientRect().top + scrollY;
    stickyTop = parseFloat(getComputedStyle(wayfinding!).top) || 0;
    const inset = parseFloat(getComputedStyle(stops[0]!).scrollMarginTop) || 0;
    wayfinding!.toggleAttribute("data-sticky", sticky.matches && wayfinding!.offsetHeight + inset + 24 < innerHeight);
    stops.forEach((stop, i) =>
      stop.toggleAttribute("data-hold", animate.matches && (articles[i]?.offsetHeight ?? 0) + inset + 24 < innerHeight),
    );
    schedule();
  }
  function render() {
    frame = 0;
    const y = scrollY;
    const ins = mastheadHeight + 24;
    const tops = stopTops.map((top) => top - y);
    const line = Math.max(ins + 3, innerHeight * 0.28);
    const next = near
      ? Math.max(
          0,
          tops.findLastIndex((top) => top <= line),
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
    const isSticky = wayfinding!.hasAttribute("data-sticky");
    const pinned = animate.matches && isSticky && tops.length > 1;
    if (near && animate.matches) {
      const top = isSticky ? Math.max(stickyTop, illustrationTop - y) : illustrationTop - y;
      const entry = (innerHeight - top) / (innerHeight * 0.8);
      const journey = (line - tops[0]!) / Math.max(1, tops.at(-1)! - tops[0]!);
      pose(Math.max(0, Math.min(1, pinned ? Math.max(entry * 0.38, 0.38 + journey * 0.62) : entry)));
    } else pose(0);
  }
  new IntersectionObserver(([entry]) => {
    near = entry?.isIntersecting ?? false;
    schedule();
  }).observe(experience);
  const sizing = new ResizeObserver(setup);
  sizing.observe(document.body);
  sizing.observe(wayfinding);
  addEventListener("pageshow", setup);
  addEventListener("scroll", () => near && schedule(), { passive: true });
  animate.addEventListener("change", setup);
  sticky.addEventListener("change", setup);
  setup();
  links.forEach((link, index) =>
    link.addEventListener("keydown", (event) => {
      const step =
        event.key === "ArrowDown" || event.key === "ArrowRight"
          ? 1
          : event.key === "ArrowUp" || event.key === "ArrowLeft"
            ? -1
            : 0;
      if (!step || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      links[(index + step + links.length) % links.length]?.focus();
    }),
  );
}
