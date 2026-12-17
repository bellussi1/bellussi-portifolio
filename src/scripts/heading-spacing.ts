/** CSS cap-height is the fallback. On wrapped titles, include accents and descenders. */
function fit() {
  const headings = document.querySelectorAll<HTMLElement>("main h2, main h3");
  for (const heading of headings) heading.style.lineHeight = "";
  for (const heading of headings) {
    const style = getComputedStyle(heading);
    if (heading.clientHeight > 1.5 * parseFloat(style.lineHeight)) heading.style.lineHeight = "calc(1em + 8px)";
  }
}
void document.fonts.ready.then(fit);
addEventListener("resize", () => requestAnimationFrame(fit));
