const work = document.querySelector<HTMLElement>("#work");
if (work) {
  const panels = [...work.querySelectorAll<HTMLElement>("[data-project-panel]")];
  const stops = [...work.querySelectorAll<HTMLAnchorElement>("[data-stop]")];
  const steps = [...work.querySelectorAll<HTMLAnchorElement>("[data-page-step]")];
  const pagerPrev = work.querySelector<HTMLAnchorElement>("[data-page-prev]");
  const pagerNext = work.querySelector<HTMLAnchorElement>("[data-page-next]");
  const footPrev = work.querySelector<HTMLAnchorElement>("[data-foot-prev]");
  const footNext = work.querySelector<HTMLAnchorElement>("[data-foot-next]");
  const number = work.querySelector<HTMLElement>("[data-page-number]");
  const contents = work.querySelector("details")!;
  const edition = work.querySelector<HTMLElement>(".edition")!;
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const key = "portfolio-issue-return";
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  let active: HTMLElement | undefined;
  let leaving: HTMLElement | undefined;
  function finish() {
    if (!leaving) return;
    leaving.hidden = true;
    leaving.inert = false;
    delete leaving.dataset.leaving;
    leaving = undefined;
  }
  edition.addEventListener("animationend", (e) => e.target === leaving && !e.pseudoElement && finish());
  motion.addEventListener("change", finish);
  const name = (panel: HTMLElement) => panel.querySelector(".byline strong")?.textContent?.trim() ?? "";
  function bind(link: HTMLAnchorElement | null, panel: HTMLElement | undefined, label: string) {
    if (!link) return;
    link.hidden = !panel;
    if (!panel) return;
    link.setAttribute("href", "#" + panel.id);
    const target = link.querySelector(label);
    if (target) target.textContent = name(panel);
  }
  function select(id: string, turn = false) {
    const panel = panels.find((item) => item.id === id);
    if (!panel) return;
    finish();
    const previous = active;
    active = panel;
    for (const item of panels) {
      item.hidden = item !== panel && item !== previous;
      delete item.dataset.turn;
    }
    if (previous && previous !== panel) {
      if (turn && motion.matches) {
        leaving = previous;
        previous.inert = true;
        previous.dataset.leaving = panel.dataset.turn =
          panels.indexOf(panel) > panels.indexOf(previous) ? "forward" : "backward";
      } else previous.hidden = true;
    }
    const mark = (list: HTMLAnchorElement[], attr: string, value: string) =>
      list.forEach((link) => (link.hash === `#${id}` ? link.setAttribute(attr, value) : link.removeAttribute(attr)));
    mark(stops, "aria-current", "true");
    mark(steps, "aria-current", "page");
    const index = panels.indexOf(panel);
    if (number) {
      number.textContent = (number.dataset.pageFormat ?? "{n} / {total}")
        .replace("{n}", String(index + 1))
        .replace("{total}", String(panels.length));
    }
    bind(pagerPrev, panels[index - 1], "[data-pager-name]");
    bind(pagerNext, panels[index + 1], "[data-pager-name]");
    bind(footPrev, panels[index - 1], "[data-foot-label]");
    bind(footNext, panels[index + 1], "[data-foot-label]");
    return panel;
  }
  function sync() {
    const panel = select(location.hash.slice(1));
    if (!panel) {
      if (!work!.hasAttribute("data-issue-ready") || !location.hash || location.hash === "#work")
        select(panels[0]?.id ?? "");
      else for (const item of panels) delete item.dataset.turn;
    }
    return panel;
  }
  sync();
  work.dataset.issueReady = "";
  const primary = (e: MouseEvent) =>
    !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
  function navigate(hash: string) {
    const panel = select(hash.slice(1), true);
    if (!panel) return;
    contents.open = false;
    if (location.hash !== hash) {
      history.pushState(null, "", hash);
      dispatchEvent(new Event("portfolio:fragmentchange"));
    }
    panel.querySelector("h3")?.focus({ preventScroll: true });
    const top = document.querySelector(".masthead")?.getBoundingClientRect().bottom ?? 0;
    if (edition.getBoundingClientRect().top < top) panel.scrollIntoView({ behavior: "instant" });
  }
  const flip = (step: number) => {
    const next = active && panels[panels.indexOf(active) + step];
    if (next) navigate("#" + next.id);
  };
  work.addEventListener("click", (event) => {
    if (!primary(event)) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
    if (!link) return;
    if (link.matches("[data-project-cta]")) {
      const panel = link.closest<HTMLElement>("[data-project-panel]");
      if (
        panel &&
        location.hash.slice(1) === panel.id &&
        (!link.target || link.target === "_self") &&
        !link.hasAttribute("download")
      ) {
        try {
          sessionStorage.setItem(key, Date.now() + "|" + location.pathname + location.hash);
        } catch {}
      }
      return;
    }
    if (panels.some((panel) => "#" + panel.id === link.hash)) {
      event.preventDefault();
      navigate(link.hash);
    }
  });
  addEventListener("pageshow", (event) => {
    if (!event.persisted && nav?.type !== "back_forward") return;
    const hash = location.hash;
    const panel = panels.find((item) => item.id === hash.slice(1));
    if (!panel) return;
    try {
      const marker = sessionStorage.getItem(key);
      if (!marker) return;
      const [at, path] = marker.split("|", 2);
      const age = Date.now() - Number(at);
      if (!Number.isFinite(age) || age < 0 || age > 18e5) return sessionStorage.removeItem(key);
      if (path !== location.pathname + hash) return;
      sessionStorage.removeItem(key);
    } catch {
      return;
    }
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (location.hash !== hash || panel.hidden) return;
        const rect = panel.getBoundingClientRect();
        const masthead = document.querySelector(".masthead")?.getBoundingClientRect().bottom ?? 0;
        if (rect.bottom <= masthead || rect.top >= innerHeight)
          panel.scrollIntoView({ behavior: "instant", block: "start" });
        const focused = document.activeElement;
        if (focused === document.body || focused === document.documentElement)
          panel.querySelector("h3")?.focus({ preventScroll: true });
      }),
    );
  });
  addEventListener("hashchange", sync);
  addEventListener("popstate", sync);
  edition.addEventListener("keydown", (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey || event.repeat) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    flip(event.key === "ArrowRight" ? 1 : -1);
  });
  let start: Touch | undefined;
  edition.addEventListener(
    "touchstart",
    (event) => (start = event.touches.length === 1 ? event.touches[0] : undefined),
    { passive: true },
  );
  edition.addEventListener(
    "touchend",
    (event) => {
      const end = event.changedTouches[0];
      const origin = start;
      start = undefined;
      if (!origin || !end || origin.identifier !== end.identifier || getSelection()?.type === "Range") return;
      const dx = end.clientX - origin.clientX;
      const dy = end.clientY - origin.clientY;
      if (Math.abs(dx) > Math.max(56, Math.abs(dy) * 2)) flip(dx < 0 ? 1 : -1);
    },
    { passive: true },
  );
}
