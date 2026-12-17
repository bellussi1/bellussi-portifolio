import { bridgeView, type Span } from "../lib/bridge";
import { phase } from "../lib/projection";

export function bridgeModel(root: HTMLElement) {
  const svg = root.querySelector<SVGSVGElement>(".bridge-plate")!;
  const completion = svg.querySelector("[data-bridge-completion]")!;
  const skyline = svg.querySelector(".skyline")!;
  const base = svg.querySelector("[data-bridge-base]")!;
  const masts = svg.querySelectorAll("[data-bridge-mast]");
  function bind(name: Span, index: number) {
    const deck = svg.querySelector('[data-bridge-deck="' + name + '"]')!;
    const side = svg.querySelectorAll(".concrete-shade")[index]!;
    const parapet = deck.querySelector(".deck-parapet")!;
    const frame = deck.querySelector(".deck-frame")!;
    const flange = deck.querySelector(".deck-flange")!;
    const guides = deck.querySelector(".deck-guides")!;
    const rail = deck.querySelector(".deck-rail")!;
    const girder = deck.querySelector(".deck-beam")!;
    const braces = deck.querySelector(".deck-braces")!;
    const beams = deck.querySelectorAll(".deck-casing, .deck-surface");
    const top = deck.querySelector(".deck-top")!;
    const shoes = deck.querySelector(".shoes")!;
    const lane = deck.querySelector(".deck-lane")!;
    const cables = svg.querySelectorAll("." + name + "-stays .bridge-cable");
    return (span: ReturnType<typeof bridgeView>[Span]) => {
      masts[index]!.setAttribute("transform", span.mast);
      side.setAttribute("d", span.side);
      parapet.setAttribute("d", span.parapet);
      frame.setAttribute("opacity", String(phase(span.separation, 10, 26)));
      flange.setAttribute("d", span.flange);
      flange.setAttribute("transform", "translate(0 " + span.separation + ")");
      guides.setAttribute("d", span.guides);
      rail.setAttribute("d", span.deck);
      rail.setAttribute("transform", "translate(0 " + span.offset + ")");
      girder.setAttribute("d", span.deck);
      girder.setAttribute("transform", "translate(0 " + span.separation + ")");
      braces.setAttribute("d", span.braces);
      beams.forEach((el) => el.setAttribute("d", span.deck));
      top.setAttribute("d", span.surface);
      shoes.setAttribute("d", span.shoes);
      lane.setAttribute("d", span.lane);
      span.stays.forEach(({ low, high }, i) => {
        cables[i * 2]!.setAttribute("d", low);
        cables[i * 2 + 1]!.setAttribute("d", high);
      });
    };
  }
  const rear = bind("rear", 0),
    front = bind("front", 1);
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const track = root.parentElement!;
  let pinTop = 0;
  let trackTop = 0;
  let trackHeight = 0;
  let rootHeight = 0;
  let svgHeight = 0;
  let scrollMax = 0;
  function layout() {
    rootHeight = root.offsetHeight;
    const space = innerHeight - rootHeight;
    pinTop = Math.round(Math.min(innerHeight * 0.38, space - 72));
    track.style.setProperty("--bridge-top", pinTop + "px");
    track.toggleAttribute("data-tour", motion.matches && pinTop >= 72);
    trackTop = track.getBoundingClientRect().top + scrollY;
    trackHeight = track.offsetHeight;
    svgHeight = svg.getBoundingClientRect().height;
    scrollMax = document.documentElement.scrollHeight - innerHeight;
    schedule();
  }
  let frame = 0,
    previous = 0,
    entered = 0,
    visible = false;
  function render(now: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    // Measure the moving track, since the figure stops moving during the orbit.
    const y = scrollY;
    const top = trackTop - y;
    const hold = trackHeight - rootHeight;
    const visibleHeight = innerHeight - top;
    const remaining = scrollMax - y;
    const approach = hold > 1 ? innerHeight - pinTop : (innerHeight + svgHeight) / 2;
    const travel = Math.min(approach + hold, visibleHeight + remaining);
    const progress = phase(visibleHeight / Math.max(1, travel), 0.12, 1);
    const entrance = phase(now - entered, 0, 2050);
    const t = motion.matches ? Math.round(progress * entrance * 240) / 240 : 0;
    if (t !== previous) {
      const view = bridgeView(t);
      rear(view.rear);
      front(view.front);
      base.setAttribute("transform", view.base);
      skyline.setAttribute("transform", "translate(" + -115 * t + " 0)");
      completion.setAttribute("d", view.front.lane);
      previous = t;
    }
    if (motion.matches && entrance < 1) schedule();
  }
  function schedule() {
    if (visible && !frame) frame = requestAnimationFrame(render);
  }
  new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    if (visible && !entered) entered = performance.now();
    schedule();
  }).observe(svg);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", layout);
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(layout);
    ro.observe(root);
    ro.observe(document.body);
  }
  layout();
  document.addEventListener("visibilitychange", schedule);
  motion.addEventListener("change", layout);
}

const bridge = document.querySelector<HTMLElement>("[data-contact-bridge]");
if (bridge && "IntersectionObserver" in window) {
  bridgeModel(bridge);
  const assembleMotion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  if (assembleMotion.matches) {
    const arrival = bridge.querySelector("[data-bridge-completion]");
    let started = false;
    const settle = () => {
      observer.disconnect();
      arrival?.removeEventListener("animationend", settle);
      assembleMotion.removeEventListener("change", stopForPreference);
      document.removeEventListener("visibilitychange", stopWhenHidden);
      bridge.setAttribute("data-bridge-state", "settled");
    };
    const stopForPreference = () => {
      if (!assembleMotion.matches) settle();
    };
    const stopWhenHidden = () => {
      if (started && document.hidden) settle();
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
    assembleMotion.addEventListener("change", stopForPreference);
    document.addEventListener("visibilitychange", stopWhenHidden);
    arrival?.addEventListener("animationend", settle, { once: true });
  }
}
