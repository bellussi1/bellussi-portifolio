const work = document.querySelector<HTMLElement>("#work");

if (work) {
  const index = Array.from(work.querySelectorAll<HTMLAnchorElement>("[data-stop]"));
  const panels = Array.from(work.querySelectorAll<HTMLElement>("[data-project-panel]"));
  const controls = work.querySelectorAll<HTMLAnchorElement>(
    "[data-stop], [data-page-prev], [data-page-next], [data-page-step], [data-foot-prev], [data-foot-next]",
  );
  const pagerPrev = work.querySelector<HTMLAnchorElement>("[data-page-prev]");
  const pagerNext = work.querySelector<HTMLAnchorElement>("[data-page-next]");
  const pageNumber = work.querySelector<HTMLElement>("[data-page-number]");
  const stepLinks = Array.from(work.querySelectorAll<HTMLAnchorElement>("[data-page-step]"));
  const footPrev = work.querySelector<HTMLAnchorElement>("[data-foot-prev]");
  const footNext = work.querySelector<HTMLAnchorElement>("[data-foot-next]");

  const contents = work.querySelector("details")!;
  const edition = work.querySelector<HTMLElement>(".edition")!;
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  let active: HTMLElement | undefined;
  let leaving: HTMLElement | undefined;
  function finishTurn() {
    if (!leaving) return;
    leaving.hidden = true;
    leaving.inert = false;
    leaving.style.height = "";
    delete leaving.dataset.leaving;
    leaving = undefined;
    edition.style.height = "";
  }
  edition.addEventListener("animationend", (event) => {
    if (event.target === leaving && !event.pseudoElement) finishTurn();
  });
  motion.addEventListener("change", finishTurn);

  function select(id: string, turn = false) {
    const panel = panels.find((item) => item.id === id);
    if (!panel) return;

    finishTurn();
    const previous = active;
    active = panel;
    for (const item of panels) {
      item.hidden = item !== panel && item !== previous;
      delete item.dataset.turn;
    }
    if (previous && previous !== panel) {
      if (turn && motion.matches) {
        const fromHeight = previous.offsetHeight;
        const toHeight = panel.offsetHeight;
        previous.style.height = `${fromHeight}px`;
        edition.style.height = `${fromHeight}px`;
        void edition.offsetHeight;
        edition.style.height = `${toHeight}px`;
        leaving = previous;
        previous.inert = true;
        previous.dataset.leaving = panel.dataset.turn =
          panels.indexOf(panel) > panels.indexOf(previous) ? "forward" : "backward";
      } else previous.hidden = true;
    }
    for (const link of index) {
      if (link.hash === `#${id}`) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    for (const link of stepLinks) {
      if (link.hash === `#${id}`) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    const currentIndex = panels.indexOf(panel);
    if (pageNumber) {
      const format = pageNumber.dataset.pageFormat ?? "{n} / {total}";
      pageNumber.textContent = format
        .replace("{n}", String(currentIndex + 1))
        .replace("{total}", String(panels.length));
    }
    const prevPanel = panels[currentIndex - 1];
    const nextPanel = panels[currentIndex + 1];
    const nameOf = (item: HTMLElement) => item.querySelector(".byline strong")?.textContent?.trim() ?? "";
    if (pagerPrev) {
      pagerPrev.hidden = !prevPanel;
      if (prevPanel) {
        pagerPrev.href = `#${prevPanel.id}`;
        const label = pagerPrev.querySelector("[data-pager-name]");
        if (label) label.textContent = nameOf(prevPanel);
      }
    }
    if (pagerNext) {
      pagerNext.hidden = !nextPanel;
      if (nextPanel) {
        pagerNext.href = `#${nextPanel.id}`;
        const label = pagerNext.querySelector("[data-pager-name]");
        if (label) label.textContent = nameOf(nextPanel);
      }
    }
    if (footPrev) {
      footPrev.hidden = !prevPanel;
      if (prevPanel) {
        footPrev.href = `#${prevPanel.id}`;
        const label = footPrev.querySelector("[data-foot-label]");
        if (label) label.textContent = nameOf(prevPanel);
      }
    }
    if (footNext) {
      footNext.hidden = !nextPanel;
      if (nextPanel) {
        footNext.href = `#${nextPanel.id}`;
        const label = footNext.querySelector("[data-foot-label]");
        if (label) label.textContent = nameOf(nextPanel);
      }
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

  function navigate(hash: string) {
    const panel = select(hash.slice(1), true);
    if (!panel) return;
    contents.open = false;
    if (location.hash !== hash) {
      history.pushState(null, "", hash);
      window.dispatchEvent(new Event("portfolio:fragmentchange"));
    }
    panel.querySelector("h3")?.focus({ preventScroll: true });
    const top = document.querySelector(".masthead")?.getBoundingClientRect().bottom ?? 0;
    if (edition.getBoundingClientRect().top < top) panel.scrollIntoView({ behavior: "instant" });
  }

  for (const control of controls) {
    control.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(control.hash);
    });
  }

  function flip(direction: number) {
    if (!active) return;
    const next = panels[panels.indexOf(active) + direction];
    if (next) navigate("#" + next.id);
  }
  edition.addEventListener("keydown", (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey || event.repeat) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    flip(event.key === "ArrowRight" ? 1 : -1);
  });

  let start: Touch | undefined;
  edition.addEventListener(
    "touchstart",
    (event) => {
      start = event.touches.length === 1 ? event.touches[0] : undefined;
    },
    { passive: true },
  );
  edition.addEventListener(
    "touchend",
    (event) => {
      const end = event.changedTouches[0];
      const origin = start;
      start = undefined;
      if (!origin || !end || origin.identifier !== end.identifier || window.getSelection()?.type === "Range") return;
      const dx = end.clientX - origin.clientX;
      const dy = end.clientY - origin.clientY;
      if (Math.abs(dx) > Math.max(56, Math.abs(dy) * 2)) flip(dx < 0 ? 1 : -1);
    },
    { passive: true },
  );
}
