import Lenis from "lenis";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Calibrated Lenis smooth scroll
let lenis: Lenis | null = null;
if (!prefersReducedMotion) {
  lenis = new Lenis({
    lerp: 0.14,
    wheelMultiplier: 1.05,
    smoothWheel: true,
  });

  const raf = (time: number) => {
    lenis?.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}

// Smooth anchor navigation
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(target, { offset: -84, duration: 0.7 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  });
});

// 2. Floating Dynamic Island: reading progress + scroll state + active section (always visible)
const island = document.querySelector<HTMLElement>("[data-island-header]");

const updateScrollState = () => {
  const currentY = window.scrollY;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, currentY / maxScroll));

  if (island) {
    island.style.setProperty("--scroll-progress", progress.toFixed(4));
    island.dataset.scrolled = currentY > 24 ? "true" : "false";
  }
};

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav-target]"));
const sections = navLinks
  .map((link) => {
    const id = link.dataset.navTarget;
    return id ? document.getElementById(id) : null;
  })
  .filter((el): el is HTMLElement => el !== null);

if (sections.length > 0) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const activeId = entry.target.id;
        for (const link of navLinks) {
          const isActive = link.dataset.navTarget === activeId;
          link.dataset.active = isActive ? "true" : "false";
          if (isActive) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        }
      }
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((sec) => navObserver.observe(sec));
}

// 3. Mobile drawer with focus-trap, Escape, and scroll lock
const drawer = document.querySelector<HTMLElement>("[data-mobile-drawer]");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
const closeBtn = document.querySelector<HTMLButtonElement>("[data-menu-close]");

const setDrawerOpen = (open: boolean) => {
  if (!drawer || !openBtn) return;
  openBtn.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
  if (open) {
    drawer.hidden = false;
    requestAnimationFrame(() => {
      drawer.dataset.open = "true";
    });
    lenis?.stop();
    closeBtn?.focus();
  } else {
    drawer.dataset.open = "false";
    const finishClose = () => {
      drawer.hidden = true;
    };
    if (prefersReducedMotion) {
      finishClose();
    } else {
      window.setTimeout(finishClose, 260);
    }
    lenis?.start();
    openBtn.focus();
  }
};

openBtn?.addEventListener("click", () => setDrawerOpen(true));
closeBtn?.addEventListener("click", () => setDrawerOpen(false));
drawer?.addEventListener("click", (e) => {
  if (e.target === drawer) setDrawerOpen(false);
});
drawer?.querySelectorAll("[data-drawer-link]").forEach((link) => {
  link.addEventListener("click", () => setDrawerOpen(false));
});

document.addEventListener("keydown", (e) => {
  if (!drawer || drawer.hidden) return;
  if (e.key === "Escape") {
    setDrawerOpen(false);
    return;
  }
  if (e.key === "Tab") {
    const focusables = Array.from(
      drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

// 4. Theme toggle with View Transitions radial reveal
const themeBtn = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
const themeColorMeta = document.querySelector<HTMLMetaElement>("[data-theme-color]");

const syncThemeButton = (theme: "dark" | "light") => {
  if (!themeBtn) return;
  themeBtn.setAttribute("aria-pressed", String(theme === "light"));
  const label = theme === "dark" ? themeBtn.dataset.labelDark : themeBtn.dataset.labelLight;
  if (label) themeBtn.setAttribute("aria-label", label);
};

syncThemeButton(document.documentElement.dataset.theme === "light" ? "light" : "dark");

const applyTheme = (nextTheme: "dark" | "light") => {
  document.documentElement.dataset.theme = nextTheme;
  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch {}
  themeColorMeta?.setAttribute("content", nextTheme === "light" ? "#f4efe3" : "#141311");
  syncThemeButton(nextTheme);
};

themeBtn?.addEventListener("click", (e) => {
  const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  const next: "dark" | "light" = current === "dark" ? "light" : "dark";

  const x = e.clientX || window.innerWidth / 2;
  const y = e.clientY || 24;
  const maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  document.documentElement.style.setProperty("--vt-x", `${x}px`);
  document.documentElement.style.setProperty("--vt-y", `${y}px`);
  document.documentElement.style.setProperty("--vt-r", `${maxR}px`);

  const docWithVT = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };

  if (!prefersReducedMotion && typeof docWithVT.startViewTransition === "function") {
    docWithVT.startViewTransition(() => applyTheme(next));
  } else {
    applyTheme(next);
  }
});

// 5. Language switcher preserving scroll position
document.querySelectorAll<HTMLAnchorElement>("[data-lang-switch]").forEach((link) => {
  link.addEventListener("click", () => {
    try {
      sessionStorage.setItem("portfolio-scroll-y", String(window.scrollY));
    } catch {}
  });
});

// 6. ATLAS accessible tabs
const tabRoot = document.querySelector<HTMLElement>("[data-atlas-tabs]");
if (tabRoot) {
  const tabs = Array.from(tabRoot.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(tabRoot.querySelectorAll<HTMLElement>('[role="tabpanel"]'));

  const activateTab = (targetTab: HTMLButtonElement) => {
    const targetId = targetTab.getAttribute("aria-controls");
    tabs.forEach((tab) => {
      const selected = tab === targetTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      const isTarget = panel.id === targetId;
      panel.dataset.active = isTarget ? "true" : "false";
      panel.setAttribute("aria-hidden", String(!isTarget));
      panel.inert = !isTarget;
    });
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (e) => {
      let nextIdx = idx;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabs.length - 1;
      else return;
      e.preventDefault();
      const nextTab = tabs[nextIdx];
      if (nextTab) {
        activateTab(nextTab);
        nextTab.focus();
      }
    });
  });
}

// 7. Cursor spotlight cards (hover-capable fine pointers only)
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll<HTMLElement>(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });
}

// 8. Entrance reveal choreography
const revealEls = document.querySelectorAll<HTMLElement>("[data-reveal]");
if (prefersReducedMotion) {
  revealEls.forEach((el) => el.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    },
    { threshold: 0.04, rootMargin: "0px 0px -10px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
}

// 9. Copy email feedback
const copyBtn = document.querySelector<HTMLButtonElement>("[data-copy-email]");
const copyStatus = document.querySelector<HTMLElement>("[data-copy-status]");
copyBtn?.addEventListener("click", async () => {
  const email = copyBtn.dataset.copyEmail;
  if (!email) return;
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.dataset.copied = "true";
    if (copyStatus && copyBtn.dataset.copiedMsg) {
      copyStatus.textContent = copyBtn.dataset.copiedMsg;
    }
    window.setTimeout(() => {
      delete copyBtn.dataset.copied;
    }, 1800);
  } catch {}
});

// 10. Parallax fallback for browsers without CSS animation-timeline: view()
const pageBottomArt = document.querySelector<HTMLElement>(".page-bottom-art");
if (pageBottomArt && !prefersReducedMotion && !CSS.supports("animation-timeline", "view()")) {
  const updateParallax = () => {
    const remaining = Math.max(0, document.documentElement.scrollHeight - window.innerHeight - window.scrollY);
    const ratio = Math.min(1, remaining / Math.max(1, window.innerHeight));
    const offsetY = (ratio * 80).toFixed(1);
    const scale = (1 + ratio * 0.04).toFixed(4);
    pageBottomArt.style.transform = `translate3d(0, ${offsetY}px, 0) scale(${scale})`;
  };
  window.addEventListener("scroll", updateParallax, { passive: true });
  updateParallax();
}
