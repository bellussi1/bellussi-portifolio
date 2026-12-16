import "./scenes";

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

// 1. Floating header: scrolled state + reading progress
const island = document.querySelector<HTMLElement>("[data-island-header]");
const islandProgress = island?.querySelector<HTMLElement>(".island-progress");
let headerFrame = 0;
const renderHeader = () => {
  headerFrame = 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const y = window.scrollY;
  if (island) island.dataset.scrolled = String(y > 16);
  if (islandProgress) {
    const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    islandProgress.style.setProperty("--scroll-progress", progress.toFixed(4));
  }
};
const scheduleHeader = () => {
  if (!headerFrame) headerFrame = requestAnimationFrame(renderHeader);
};
window.addEventListener("scroll", scheduleHeader, { passive: true });
window.addEventListener("resize", scheduleHeader);
new ResizeObserver(scheduleHeader).observe(document.body);
renderHeader();

// 2. Mobile drawer
const drawer = document.querySelector<HTMLDialogElement>("[data-mobile-drawer]");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
if (drawer && openBtn) {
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
  drawer.querySelectorAll("[data-drawer-link]").forEach((link) => {
    link.addEventListener("click", () => drawer.close());
  });
  const desktop = window.matchMedia("(min-width: 64rem)");
  desktop.addEventListener("change", () => {
    if (desktop.matches && drawer.open) drawer.close();
  });
}

// 3. Theme toggle with a radial reveal from the solar disc.
const themeButtons = document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]");
const themeOrigin = document.querySelector("[data-theme-origin]");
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

    const sun = themeOrigin?.getBoundingClientRect();
    const sunX = sun ? sun.left + sun.width / 2 : -1;
    const sunY = sun ? sun.top + sun.height / 2 : -1;
    const sunVisible = sunX > 0 && sunX < window.innerWidth && sunY > 0 && sunY < window.innerHeight;
    const trigger = button.getBoundingClientRect();
    const x = sunVisible ? sunX : trigger.left + trigger.width / 2;
    const y = sunVisible ? sunY : trigger.top + trigger.height / 2;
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
for (const link of document.querySelectorAll<HTMLAnchorElement>("[data-lang-switch]")) {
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
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    try {
      sessionStorage.setItem("portfolio-scroll-y", String(window.scrollY));
    } catch {}
  });
}

// 5. ATLAS screen tabs
const tabRoot = document.querySelector<HTMLElement>("[data-atlas-tabs]");
if (tabRoot) {
  const tabs = Array.from(tabRoot.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(tabRoot.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  const activate = (target: HTMLButtonElement) => {
    const id = target.getAttribute("aria-controls");
    tabs.forEach((t) => {
      t.setAttribute("aria-selected", String(t === target));
      t.tabIndex = t === target ? 0 : -1;
    });
    panels.forEach((panel) => {
      const active = panel.id === id;
      panel.dataset.active = String(active);
      panel.setAttribute("aria-hidden", String(!active));
      panel.inert = !active;

      const image = active ? panel.querySelector<HTMLImageElement>("img[data-src]") : null;
      if (image?.dataset.src) {
        if (image.dataset.srcset) image.srcset = image.dataset.srcset;
        image.src = image.dataset.src;
        delete image.dataset.src;
        delete image.dataset.srcset;
      }
    });
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (e) => {
      const idx =
        e.key === "ArrowRight" || e.key === "ArrowDown"
          ? (i + 1) % tabs.length
          : e.key === "ArrowLeft" || e.key === "ArrowUp"
            ? (i - 1 + tabs.length) % tabs.length
            : e.key === "Home"
              ? 0
              : e.key === "End"
                ? tabs.length - 1
                : -1;
      if (idx >= 0 && tabs[idx]) {
        e.preventDefault();
        activate(tabs[idx]);
        tabs[idx].focus();
      }
    });
  });
}

// 6. Copy e-mail with status feedback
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
