/** CSS cap-height is the fallback. On wrapped titles, include accents and descenders. */
function lineHeight(heading: HTMLElement, ctx: CanvasRenderingContext2D) {
  const style = getComputedStyle(heading);
  if (heading.clientHeight < 1.5 * parseFloat(style.lineHeight)) return "";
  const lines: string[] = [];
  const range = document.createRange();
  const nodes = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  let top = -Infinity;
  for (let node = nodes.nextNode(); node; node = nodes.nextNode()) {
    const text = node.textContent ?? "";
    for (const match of text.matchAll(/\S+/gu)) {
      const i = match.index;
      range.setStart(node, i);
      range.setEnd(node, i + match[0].length);
      const rect = range.getBoundingClientRect();
      if (!rect.width) continue;
      if (rect.top > top + 1) {
        lines.push("");
        top = rect.top;
      }
      lines[lines.length - 1] += (lines[lines.length - 1] ? " " : "") + match[0];
    }
  }
  if (lines.length < 2) return "";
  ctx.font = style.fontWeight + " " + style.fontSize + " " + style.fontFamily;
  const metrics = lines.map((text) => ctx.measureText(text));
  const heights = metrics.slice(1).map((m, i) => metrics[i]!.actualBoundingBoxDescent + m.actualBoundingBoxAscent + 8);
  return Math.max(...heights) + "px";
}

const ctx = document.createElement("canvas").getContext("2d");
if (ctx && typeof ResizeObserver !== "undefined") {
  const observer = new ResizeObserver((entries) =>
    requestAnimationFrame(() => {
      const updates = entries.map(
        ({ target }) => [target as HTMLElement, lineHeight(target as HTMLElement, ctx)] as const,
      );
      for (const [el, height] of updates) {
        if (el.style.lineHeight !== height) el.style.lineHeight = height;
      }
    }),
  );
  void document.fonts.ready.then(() =>
    document.querySelectorAll("main h2, main h3").forEach((el) => observer.observe(el)),
  );
}
