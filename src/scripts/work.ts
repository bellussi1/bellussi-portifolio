const work = document.querySelector<HTMLElement>("#work");

if (work) {
  const index = Array.from(work.querySelectorAll<HTMLAnchorElement>("[data-stop]"));
  const panels = Array.from(work.querySelectorAll<HTMLElement>("[data-project-panel]"));
  const controls = work.querySelectorAll<HTMLAnchorElement>("[data-stop], [data-page]");

  function select(id: string, turn = false) {
    const panel = panels.find((item) => item.id === id);
    if (!panel) return;

    const from = panels.findIndex((item) => !item.hidden);
    const to = panels.indexOf(panel);
    for (const item of panels) {
      item.hidden = item !== panel;
      if (turn && item === panel && from >= 0 && from !== to) {
        item.dataset.turn = to > from ? "forward" : "backward";
      } else {
        delete item.dataset.turn;
      }
    }
    for (const link of index) {
      if (link.hash === `#${id}`) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    return panel;
  }

  function syncHash() {
    const panel = select(location.hash.slice(1));
    if (!panel) {
      if (!work?.hasAttribute("data-issue-ready") || location.hash === "#work" || !location.hash) {
        select(panels[0]?.id ?? "");
      } else {
        for (const item of panels) delete item.dataset.turn;
      }
    }
    return panel;
  }

  syncHash();
  work.dataset.issueReady = "";
  const returnKey = "portfolio-issue-return";
  const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;

  work.querySelectorAll<HTMLAnchorElement>("[data-project-cta]").forEach((link) => {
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
      const panel = link.closest<HTMLElement>("[data-project-panel]");
      if (
        !panel ||
        location.hash.slice(1) !== panel.id ||
        (link.target && link.target !== "_self") ||
        link.hasAttribute("download")
      )
        return;
      try {
        sessionStorage.setItem(returnKey, Date.now() + "|" + location.pathname + location.hash);
      } catch {}
    });
  });

  window.addEventListener("pageshow", (event) => {
    if (!event.persisted && navigation?.type !== "back_forward") return;
    const hash = location.hash;
    const panel = panels.find((item) => item.id === hash.slice(1));
    if (!panel) return;
    try {
      const marker = sessionStorage.getItem(returnKey);
      if (!marker) return;
      const [openedAt, fromPath] = marker.split("|", 2);
      const age = Date.now() - Number(openedAt);
      if (!Number.isFinite(age) || age < 0 || age > 30 * 60 * 1000) {
        sessionStorage.removeItem(returnKey);
        return;
      }
      if (fromPath !== location.pathname + hash) return;
      sessionStorage.removeItem(returnKey);
    } catch {
      return;
    }

    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (location.hash !== hash || panel.hidden) return;
        const rect = panel.getBoundingClientRect();
        const mastheadBottom = document.querySelector(".masthead")?.getBoundingClientRect().bottom ?? 0;
        // Keep native restoration unless it put this returned-to story entirely out of view.
        if (rect.bottom <= mastheadBottom || rect.top >= innerHeight) {
          panel.scrollIntoView({ behavior: "instant", block: "start" });
        }
        if (document.activeElement === document.body || document.activeElement === document.documentElement) {
          panel.querySelector("h3")?.focus({ preventScroll: true });
        }
      }),
    );
  });
  window.addEventListener("hashchange", syncHash);
  window.addEventListener("popstate", syncHash);

  for (const control of controls) {
    let pointerActivation = false;
    control.addEventListener("pointerdown", (event) => {
      pointerActivation = event.isPrimary && event.button === 0;
    });
    control.addEventListener("pointercancel", () => {
      pointerActivation = false;
    });
    control.addEventListener("keydown", () => {
      pointerActivation = false;
    });
    control.addEventListener("click", (event) => {
      const fromPointer = pointerActivation;
      pointerActivation = false;
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const panel = select(control.hash.slice(1), fromPointer && location.hash !== control.hash);
      if (!panel) return;
      event.preventDefault();
      if (location.hash !== control.hash) {
        history.pushState(null, "", control.hash);
        window.dispatchEvent(new Event("portfolio:fragmentchange"));
      }
      panel.querySelector("h3")?.focus({ preventScroll: fromPointer });
    });
  }
}
