import "./scenes";
import "./heading-spacing";

// 0. Weighted wheel scroll (fine pointers, motion allowed). Native scroll stays
// the source of truth for anchors, keyboard, touch and scene progress.
const smoothWheel = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
let stopSmoothWheel: (() => void) | undefined;
let loadingSmoothWheel = false;
const updateSmoothWheel = async () => {
  if (!smoothWheel.matches) {
    stopSmoothWheel?.();
    stopSmoothWheel = undefined;
    return;
  }
  if (stopSmoothWheel || loadingSmoothWheel) return;

  loadingSmoothWheel = true;
  const module = await import("lenis").catch(() => undefined);
  loadingSmoothWheel = false;
  if (!module || !smoothWheel.matches) return;

  const lenis = new module.default({
    lerp: 0.085,
    wheelMultiplier: 0.95,
    prevent: (node) => node.hasAttribute("data-mobile-drawer"),
  });
  let frame = 0;
  const tick = (now: number) => {
    lenis.raf(now);
    frame = lenis.isScrolling === "smooth" ? requestAnimationFrame(tick) : 0;
  };
  lenis.on("virtual-scroll", () => {
    if (frame) return;
    lenis.raf(performance.now());
    frame = requestAnimationFrame(tick);
  });
  const navigationEvents = new AbortController();
  document.addEventListener(
    "click",
    (event) => {
      if (lenis.isScrolling !== "smooth" || !(event.target instanceof Element)) return;
      if (!event.target.closest('a[href^="#"], [data-menu-open]')) return;

      // End wheel inertia before native navigation or a modal takes focus.
      lenis.stop();
      lenis.start();
    },
    { capture: true, signal: navigationEvents.signal },
  );
  stopSmoothWheel = () => {
    cancelAnimationFrame(frame);
    navigationEvents.abort();
    lenis.destroy();
  };
};
smoothWheel.addEventListener("change", updateSmoothWheel);
void updateSmoothWheel();

const isPrimaryClick = (event: MouseEvent) =>
  !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

// Section anchors own the URL, history and scrolling. Supply focus without
// moving the viewport before the anchor's native action.
const drawer = document.querySelector<HTMLDialogElement>("[data-mobile-drawer]");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
document.querySelectorAll<HTMLAnchorElement>("[data-nav-target]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!isPrimaryClick(event)) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    if (link.hasAttribute("data-drawer-link")) drawer?.close();
    if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  });
});

if (drawer && openBtn && typeof drawer.showModal === "function") {
  openBtn.hidden = false;
  openBtn.addEventListener("click", () => {
    if (drawer.open) return;
    drawer.toggleAttribute("data-reserve-scrollbar", window.innerWidth > document.documentElement.clientWidth);
    drawer.showModal();
    openBtn.setAttribute("aria-expanded", "true");
  });
  drawer.addEventListener("close", () => {
    if (!drawer.open) openBtn.setAttribute("aria-expanded", "false");
  });
  window.addEventListener("resize", () => {
    if (drawer.open && openBtn.getClientRects().length === 0) drawer.close();
  });
}

// 3. Theme toggle with a radial reveal from the triggering control.
const themeButtons = document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]");
const themeMeta = document.querySelector<HTMLMetaElement>("[data-theme-color]");
let theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
let themeTransition: ViewTransition | undefined;

const applyTheme = () => {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {}
  themeMeta?.setAttribute("content", theme === "light" ? "#f2f1eb" : "#12181c");
  themeButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(theme === "light"));
    const label = theme === "dark" ? button.dataset.labelDark : button.dataset.labelLight;
    if (label) button.setAttribute("aria-label", label);
  });
};
applyTheme();

themeButtons.forEach((button) => {
  button.hidden = false;
  button.addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";
    if (
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches ||
      typeof document.startViewTransition !== "function"
    ) {
      applyTheme();
      return;
    }

    const trigger = button.getBoundingClientRect();
    const x = trigger.left + trigger.width / 2;
    const y = trigger.top + trigger.height / 2;
    document.documentElement.style.setProperty("--vt-x", `${x}px`);
    document.documentElement.style.setProperty("--vt-y", `${y}px`);
    document.documentElement.style.setProperty(
      "--vt-r",
      `${Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))}px`,
    );
    themeTransition?.skipTransition();
    themeTransition = document.startViewTransition(applyTheme);
  });
});

// 4. Language switcher scrollY persistence + prefetch
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
const languageLinks = document.querySelectorAll<HTMLAnchorElement>("[data-lang-switch]");
const currentFragment = () => (document.getElementById(location.hash.slice(1)) ? location.hash : "");
const setLanguageHash = (link: HTMLAnchorElement, hash: string) => {
  link.setAttribute("href", link.pathname + link.search + hash);
};
const syncLanguageHref = () => {
  const hash = currentFragment();
  languageLinks.forEach((link) => setLanguageHash(link, hash));
};
syncLanguageHref();
for (const event of ["hashchange", "popstate", "pageshow", "portfolio:fragmentchange"]) {
  window.addEventListener(event, syncLanguageHref);
}

for (const link of languageLinks) {
  let prefetchTimer = 0;
  let prefetched = false;
  link.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse" || connection?.saveData || prefetched) return;
    prefetchTimer = window.setTimeout(() => {
      const hint = document.createElement("link");
      hint.rel = "prefetch";
      hint.href = link.href;
      document.head.append(hint);
      prefetched = true;
    }, 80);
  });
  link.addEventListener("pointerleave", () => clearTimeout(prefetchTimer));
  link.addEventListener("click", (event) => {
    if (!isPrimaryClick(event)) return;
    const hash = currentFragment();
    setLanguageHash(link, hash);
    try {
      if (hash) sessionStorage.removeItem("portfolio-scroll-y");
      else sessionStorage.setItem("portfolio-scroll-y", String(window.scrollY));
    } catch {}
  });
}

// 5. Copy e-mail with status feedback
const copyBtn = document.querySelector<HTMLButtonElement>("[data-copy-email]");
const copyStatus = document.querySelector<HTMLElement>("[data-copy-status]");
copyBtn?.addEventListener("click", async () => {
  if (!copyBtn.dataset.copyEmail) return;
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.copyEmail);
    copyBtn.dataset.copied = "true";
    if (copyStatus && copyBtn.dataset.copiedMsg) copyStatus.textContent = copyBtn.dataset.copiedMsg;
    window.setTimeout(() => delete copyBtn.dataset.copied, 1800);
  } catch {}
});
