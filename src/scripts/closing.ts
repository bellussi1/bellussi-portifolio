import { bridgeModel } from "./bridge-model";

const bridge = document.querySelector<HTMLElement>("[data-contact-bridge]");
const motion = window.matchMedia("(min-width: 48em) and (prefers-reduced-motion: no-preference)");

if (bridge && "IntersectionObserver" in window) bridgeModel(bridge);

if (bridge && "IntersectionObserver" in window && motion.matches) {
  const arrival = bridge.querySelector("[data-bridge-completion]");
  let started = false;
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

  function settle() {
    observer.disconnect();
    arrival?.removeEventListener("animationend", settle);
    motion.removeEventListener("change", stopForPreference);
    document.removeEventListener("visibilitychange", stopWhenHidden);
    bridge?.setAttribute("data-bridge-state", "settled");
  }

  function stopForPreference() {
    if (!motion.matches) settle();
  }

  function stopWhenHidden() {
    if (started && document.hidden) settle();
  }

  observer.observe(bridge);
  motion.addEventListener("change", stopForPreference);
  document.addEventListener("visibilitychange", stopWhenHidden);
  arrival?.addEventListener("animationend", settle, { once: true });
}
