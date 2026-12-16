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
    lerp: 0.11,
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
  document.addEventListener("click", (event) => {
    if (lenis.isScrolling !== "smooth" || !(event.target instanceof Element)) return;
    if (!event.target.closest('a[href^="#"], [data-atlas-question], [data-menu-open]')) return;

    // End wheel inertia before native navigation or a modal takes focus.
    lenis.stop();
    lenis.start();
  }, { capture: true, signal: navigationEvents.signal });
  stopSmoothWheel = () => {
    cancelAnimationFrame(frame);
    navigationEvents.abort();
    lenis.destroy();
  };
};
smoothWheel.addEventListener("change", updateSmoothWheel);
void updateSmoothWheel();

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Floating Dynamic Island: reading progress + active section
const island = document.querySelector<HTMLElement>("[data-island-header]");
const headerBoundary = document.querySelector("[data-header-scroll-boundary]");
if (island && headerBoundary) {
  const headerObserver = new IntersectionObserver(([entry]) => {
    if (entry) island.dataset.scrolled = String(!entry.isIntersecting);
  });
  headerObserver.observe(headerBoundary);
}

const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav-target]"));
const sections = [document.getElementById("home"), ...navLinks.map((link) =>
  document.getElementById(link.dataset.navTarget ?? "")
)].filter((section): section is HTMLElement => section !== null);
if (sections.length > 0) {
  const navObs = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of navLinks) {
          const active = link.dataset.navTarget === entry.target.id;
          link.dataset.active = String(active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        }
      }
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((s) => navObs.observe(s));
}

// Follow the visible chapter even after the reader scrolls past a deep link.
const edition = document.querySelector<HTMLAnchorElement>("[data-edition]");
if (edition) {
  const chapters = [...new Set(sections)];
  const syncChapter = () => {
    const current = chapters.filter(section => section.getBoundingClientRect().top <= innerHeight * 0.4).pop();
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    edition.hash = end ? "contact" : current && current.id !== "home" ? current.id : "";
  };
  edition.addEventListener("focus", syncChapter);
  edition.addEventListener("pointerenter", syncChapter);
  edition.addEventListener("click", syncChapter);
}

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
  try { localStorage.setItem("portfolio-theme", theme); } catch {}
  themeMeta?.setAttribute("content", theme === "light" ? "#f4efe3" : "#141311");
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
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches ||
        typeof document.startViewTransition !== "function") {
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
    document.documentElement.style.setProperty("--vt-r", `${Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))}px`);
    themeTransition?.skipTransition();
    document.documentElement.dataset.recolor = "";
    const transition = document.startViewTransition(applyTheme);
    themeTransition = transition;
    void transition.finished.finally(() => {
      if (themeTransition === transition) delete document.documentElement.dataset.recolor;
    });
  });
});

// 4. Language switcher scrollY persistence + ATLAS tabs + reveal + copy email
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
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    try { sessionStorage.setItem("portfolio-scroll-y", String(window.scrollY)); } catch {}
  });
}

const tabRoot = document.querySelector<HTMLElement>("[data-atlas-tabs]");
if (tabRoot) {
  const tabs = Array.from(tabRoot.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(tabRoot.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  const vertical = window.matchMedia("(min-width: 64rem)");
  const tablist = tabRoot.querySelector('[role="tablist"]');
  const orient = () => tablist?.setAttribute("aria-orientation", vertical.matches ? "vertical" : "horizontal");
  orient();
  vertical.addEventListener("change", orient);
  const activate = (target: HTMLButtonElement) => {
    const id = target.getAttribute("aria-controls");
    const previous = tabs.findIndex(tab => tab.getAttribute("aria-selected") === "true");
    tabRoot.style.setProperty("--entry-x", previous < tabs.indexOf(target) ? "2%" : "-2%");
    tabs.forEach((t) => { t.setAttribute("aria-selected", String(t === target)); t.tabIndex = t === target ? 0 : -1; });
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
      let idx = -1;
      if (e.key === "ArrowRight" || (vertical.matches && e.key === "ArrowDown")) idx = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft" || (vertical.matches && e.key === "ArrowUp")) idx = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") idx = 0;
      if (e.key === "End") idx = tabs.length - 1;
      const next = tabs[idx];
      if (!next) return;
      e.preventDefault();
      activate(next);
      next.focus();
    });
  });
}

const atlasAnswer = document.querySelector<HTMLDialogElement>("#atlas-answer");
const answerHeading = atlasAnswer?.querySelector<HTMLElement>("#atlas-answer-title");
const answerBody = atlasAnswer?.querySelector<HTMLElement>(".atlas-answer__body");
if (atlasAnswer && answerHeading && answerBody) {
  document.querySelectorAll<HTMLDetailsElement>("[data-atlas-chapter]").forEach((chapter) => {
    const summary = chapter.querySelector("summary");
    const title = summary?.firstElementChild?.textContent?.trim();
    const copy = chapter.querySelector("[data-atlas-copy]");
    if (!summary || !title || !copy) return;

    const question = document.createElement("button");
    question.type = "button";
    question.className = summary.className;
    question.setAttribute("aria-haspopup", "dialog");
    question.setAttribute("aria-controls", atlasAnswer.id);
    question.setAttribute("data-atlas-question", "");
    question.append(...Array.from(summary.childNodes, (node) => node.cloneNode(true)));
    question.addEventListener("click", () => {
      if (atlasAnswer.open) return;
      answerHeading.textContent = title;
      answerBody.replaceChildren(...Array.from(copy.childNodes, (node) => node.cloneNode(true)));
      atlasAnswer.toggleAttribute("data-reserve-scrollbar", window.innerWidth > document.documentElement.clientWidth);
      atlasAnswer.showModal();
      answerBody.scrollTop = 0;
      answerHeading.focus({ preventScroll: true });
    });
    chapter.after(question);
    chapter.hidden = true;
  });
}

const revealEls = document.querySelectorAll<HTMLElement>("[data-reveal]");
if (!reducedMotion && "IntersectionObserver" in window) {
  const revObs = new IntersectionObserver(
    (entries, obs) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); } }),
    { threshold: 0.04, rootMargin: "0px 0px -10px 0px" }
  );
  revealEls.forEach((el) => revObs.observe(el));
  document.documentElement.dataset.revealReady = "";
}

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
