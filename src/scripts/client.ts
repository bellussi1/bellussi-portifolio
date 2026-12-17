import "./scenes";
import "./heading-spacing";

const primary = (e: MouseEvent) =>
  !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
const drawer = document.querySelector<HTMLElement>("[data-mobile-drawer]");
const open = document.querySelector<HTMLButtonElement>("[data-menu-open]");
if (drawer && open) {
  open.hidden = false;
  drawer.addEventListener("toggle", (e) =>
    open.setAttribute("aria-expanded", String((e as ToggleEvent).newState === "open")),
  );
  drawer.addEventListener("click", (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
    if (!link || !primary(e) || !link.hash) return;
    e.preventDefault();
    drawer.hidePopover();
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    if (location.hash !== link.hash) {
      history.pushState(null, "", link.hash);
      dispatchEvent(new Event("hashchange"));
      dispatchEvent(new Event("portfolio:fragmentchange"));
    }
    if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
const themeButtons = document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]");
const themeMeta = document.querySelector<HTMLMetaElement>("[data-theme-color]");
let theme: "light" | "dark" = document.documentElement.dataset.theme === "light" ? "light" : "dark";
let transition: ViewTransition | undefined;
const applyTheme = () => {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {}
  themeMeta?.setAttribute("content", theme === "light" ? "#f2f1eb" : "#12181c");
  for (const button of themeButtons) {
    button.setAttribute("aria-pressed", String(theme === "light"));
    button.setAttribute("aria-label", (theme === "dark" ? button.dataset.labelDark : button.dataset.labelLight) ?? "");
  }
};
applyTheme();
for (const button of themeButtons) {
  button.hidden = false;
  button.addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";
    if (
      !matchMedia("(prefers-reduced-motion: no-preference)").matches ||
      typeof document.startViewTransition !== "function"
    ) {
      return applyTheme();
    }
    const r = button.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const s = document.documentElement.style;
    s.setProperty("--vt-x", `${x}px`);
    s.setProperty("--vt-y", `${y}px`);
    s.setProperty("--vt-r", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
    transition?.skipTransition();
    transition = document.startViewTransition(applyTheme);
  });
}
const langLinks = document.querySelectorAll<HTMLAnchorElement>("[data-lang-switch]");
const fragment = () => (document.getElementById(location.hash.slice(1)) ? location.hash : "");
const syncLang = () => {
  const hash = fragment();
  for (const link of langLinks) link.setAttribute("href", link.pathname + link.search + hash);
};
syncLang();
for (const event of ["hashchange", "popstate", "pageshow", "portfolio:fragmentchange"])
  addEventListener(event, syncLang);
for (const link of langLinks) {
  link.addEventListener("click", (e) => {
    if (!primary(e)) return;
    const hash = fragment();
    link.setAttribute("href", link.pathname + link.search + hash);
    try {
      if (hash) sessionStorage.removeItem("portfolio-scroll-y");
      else sessionStorage.setItem("portfolio-scroll-y", String(scrollY));
    } catch {}
  });
}
const copy = document.querySelector<HTMLButtonElement>("[data-copy-email]");
const status = document.querySelector<HTMLElement>("[data-copy-status]");
copy?.addEventListener("click", async () => {
  if (!copy.dataset.copyEmail) return;
  try {
    await navigator.clipboard.writeText(copy.dataset.copyEmail);
    copy.dataset.copied = "true";
    if (status && copy.dataset.copiedMsg) status.textContent = copy.dataset.copiedMsg;
    setTimeout(() => delete copy.dataset.copied, 1800);
  } catch {}
});
