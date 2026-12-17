const links = [...document.querySelectorAll<HTMLAnchorElement>("[data-nav-target]")];
const sections = [...new Set(links.map((link) => link.hash.slice(1)))]
  .map((id) => document.getElementById(id))
  .filter((el): el is HTMLElement => !!el);
let observer: IntersectionObserver | undefined;
function observe() {
  observer?.disconnect();
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = entry.target.id;
        for (const link of links) {
          if (link.hash === "#" + id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        }
      }
    },
    { rootMargin: `-130px 0px ${131 - innerHeight}px 0px` },
  );
  for (const section of sections) observer.observe(section);
}
observe();
addEventListener("resize", observe);
addEventListener("pageshow", observe);
