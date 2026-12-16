import { test, expect } from "@playwright/test";

test.use({ reducedMotion: "no-preference", viewport: { width: 1440, height: 900 } });

test("pinned scene progress follows native scrolling in both directions", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const pinned = page.locator("[data-scene][data-pin]");
  expect(await pinned.count()).toBeGreaterThanOrEqual(2);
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

test("atlas graph morphs with scroll and the river path stays continuous", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const poses = new Set();
  for (const progress of [0, 0.5, 1]) {
    await page.evaluate((value) => {
      const el = document.querySelector("#atlas");
      const top = el.getBoundingClientRect().top + scrollY;
      const start = top - innerHeight * 0.88;
      const finish = top + el.offsetHeight - innerHeight * 0.58;
      scrollTo({ top: start + (finish - start) * value, behavior: "instant" });
    }, progress);
    await expect
      .poll(() => page.locator("#atlas").evaluate((el) => parseFloat(getComputedStyle(el).getPropertyValue("--p"))))
      .toBeCloseTo(progress, 1);
    poses.add(
      await page
        .locator("#atlas [data-node]")
        .evaluateAll((nodes) => nodes.map((node) => `${node.style.left}/${node.style.top}`).join(";")),
    );
  }
  expect(poses.size).toBe(3);

  const river = await page.evaluate(() => {
    const paths = [...document.querySelectorAll("[data-river-path]")];
    return {
      count: paths.length,
      samePath: paths.every((path) => path.getAttribute("d") === paths[0]?.getAttribute("d")),
      d: paths[0]?.getAttribute("d") ?? "",
    };
  });
  expect(river.count).toBeGreaterThanOrEqual(3);
  expect(river.samePath).toBe(true);
  expect(river.d.length).toBeGreaterThan(200);
});
