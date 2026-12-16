import { test, expect } from "@playwright/test";

test.use({ reducedMotion: "no-preference", viewport: { width: 1440, height: 900 } });

test("pinned scene progress follows native scrolling in both directions", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const pinned = page.locator("[data-scene][data-pin]");
  expect(await pinned.count()).toBeGreaterThanOrEqual(3);
  for (const scene of await pinned.all()) {
    const [top, span] = await scene.evaluate((el) => [
      el.getBoundingClientRect().top + scrollY,
      el.offsetHeight - innerHeight,
    ]);
    expect(span).toBeGreaterThan(0);
    const geometry = new Map();
    for (const progress of [0, 0.25, 0.5, 0.75, 1, 0.5, 0]) {
      await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), top + progress * span);
      await expect
        .poll(() => scene.evaluate((el) => parseFloat(getComputedStyle(el).getPropertyValue("--p"))))
        .toBeCloseTo(progress, 1);
      const pose = await scene.evaluate((el) => {
        const parts = el.querySelectorAll(".floor, .slab, [data-node]");
        return Array.from(parts, (part) => {
          const { transform, translate, left, top } = getComputedStyle(part);
          return [transform, translate, left, top].join("/");
        }).join(";");
      });
      if (geometry.has(progress)) expect(pose).toBe(geometry.get(progress));
      geometry.set(progress, pose);
    }
    expect(new Set(geometry.values()).size).toBe(5);
  }
});
