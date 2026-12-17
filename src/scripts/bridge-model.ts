import { bridgeView, type Span } from "../lib/bridge";
import { phase } from "../lib/projection";

export function bridgeModel(root: HTMLElement) {
  const svg = root.querySelector<SVGSVGElement>(".bridge-plate")!;
  const completion = svg.querySelector("[data-bridge-completion]")!;
  const skyline = svg.querySelector(".skyline")!;
  const base = svg.querySelector("[data-bridge-base]")!;
  const masts = svg.querySelectorAll("[data-bridge-mast]");
  const shades = svg.querySelectorAll(".concrete-shade");
  const decks = (["rear", "front"] as Span[]).map((name, i) => {
    const deck = svg.querySelector<SVGGElement>(`[data-bridge-deck="${name}"]`)!;
    const frame = deck.children[0]!;
    return [
      masts[i]!,
      shades[i]!,
      frame,
      frame.children[0]!,
      frame.children[1]!,
      frame.children[2]!,
      frame.children[4]!,
      frame.children[3]!,
      [deck.children[1]!, deck.children[2]!],
      deck.children[3]!,
      deck.children[4]!,
      deck.children[5]!,
      deck.children[6]!,
      [...svg.querySelectorAll(`.${name}-stays .bridge-cable`)],
    ] as const;
  });
  const set = (el: Element, attr: string, value: string | number) => el.setAttribute(attr, String(value));
  const apply = (index: number, v: ReturnType<typeof bridgeView>[Span]) => {
    const d = decks[index]!;
    set(d[0], "transform", v.mast);
    set(d[1], "d", v.side);
    set(d[10], "d", v.parapet);
    set(d[2], "opacity", phase(v.separation, 10, 26));
    set(d[3], "d", v.flange);
    set(d[3], "transform", `translate(0 ${v.separation})`);
    set(d[4], "d", v.guides);
    set(d[5], "d", v.deck);
    set(d[5], "transform", `translate(0 ${v.offset})`);
    set(d[6], "d", v.deck);
    set(d[6], "transform", `translate(0 ${v.separation})`);
    set(d[7], "d", v.braces);
    for (const c of d[8]) set(c, "d", v.deck);
    set(d[9], "d", v.surface);
    set(d[12], "d", v.shoes);
    set(d[11], "d", v.lane);
    v.stays.forEach(({ low, high }, i) => {
      set(d[13][i * 2]!, "d", low);
      set(d[13][i * 2 + 1]!, "d", high);
    });
  };
  const rm = "(prefers-reduced-motion: no-preference)";
  const motion = matchMedia(rm);
  const track = root.parentElement!;
  let pinTop = 0;
  let trackTop = 0;
  let trackHeight = 0;
  let rootHeight = 0;
  let svgHeight = 0;
  let scrollMax = 0;
  let frame = 0;
  let previous = 0;
  let entered = 0;
  let visible = false;
  const schedule = () => {
    if (visible && !frame) frame = requestAnimationFrame(render);
  };
  function layout() {
    rootHeight = root.offsetHeight;
    pinTop = Math.round(Math.min(innerHeight * 0.38, innerHeight - rootHeight - 72));
    track.style.setProperty("--bridge-top", pinTop + "px");
    track.toggleAttribute("data-tour", motion.matches && pinTop >= 72);
    trackTop = track.getBoundingClientRect().top + scrollY;
    trackHeight = track.offsetHeight;
    svgHeight = svg.getBoundingClientRect().height;
    scrollMax = document.documentElement.scrollHeight - innerHeight;
    schedule();
  }
  function render(now: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    const y = scrollY;
    const height = innerHeight - (trackTop - y);
    const hold = trackHeight - rootHeight;
    const approach = hold > 1 ? innerHeight - pinTop : (innerHeight + svgHeight) / 2;
    const travel = Math.min(approach + hold, height + scrollMax - y);
    const progress = phase(height / Math.max(1, travel), 0.12, 1);
    const entrance = phase(now - entered, 0, 2050);
    const t = motion.matches ? Math.round(progress * entrance * 240) / 240 : 0;
    if (t !== previous) {
      const view = bridgeView(t);
      apply(0, view.rear);
      apply(1, view.front);
      set(base, "transform", view.base);
      set(skyline, "transform", `translate(${-115 * t} 0)`);
      set(completion, "d", view.front.lane);
      previous = t;
    }
    if (motion.matches && entrance < 1) schedule();
  }
  new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    if (visible && !entered) entered = performance.now();
    schedule();
  }).observe(svg);
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", layout);
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(layout);
    observer.observe(root);
    observer.observe(document.body);
  }
  layout();
  document.addEventListener("visibilitychange", schedule);
  motion.addEventListener("change", layout);
}

const bridge = document.querySelector<HTMLElement>("[data-contact-bridge]");
if (bridge && "IntersectionObserver" in window) {
  bridgeModel(bridge);
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const completion = bridge.querySelector("[data-bridge-completion]");
  if (motion.matches) {
    let started = false;
    const settle = () => {
      observer.disconnect();
      bridge.dataset.bridgeState = "settled";
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (started) {
          if (!entry.isIntersecting) settle();
        } else if (!document.hidden && entry.intersectionRatio >= 0.18) {
          started = true;
          bridge.dataset.bridgeState = "assembling";
        }
      },
      { threshold: [0, 0.18] },
    );
    observer.observe(bridge);
    motion.addEventListener("change", () => motion.matches || settle());
    document.addEventListener("visibilitychange", () => started && document.hidden && settle());
    completion?.addEventListener("animationend", settle, { once: true });
  }
}
