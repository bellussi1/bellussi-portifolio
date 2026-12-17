import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });

test("Luz opens with the route and closes on the return journey", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const roof = page.locator("[data-luz-roofs]");
  const stop = async (id) => page.locator(id).evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await stop("#marketdata");
  await expect(roof).toHaveAttribute("transform", /translate/);
  const lift = () => roof.evaluate((el) => el.transform.baseVal.getItem(0).matrix.f);
  const first = await lift();
  await stop("#banco-do-brasil");
  await expect.poll(lift).toBeLessThan(first - 5);
  await expect(page.locator("[data-luz-pins]")).toHaveAttribute("visibility", "visible");
  const facade = page.locator("[data-luz-front]");
  const projectedWidth = () => facade.evaluate((el) => el.transform.baseVal.getItem(0).matrix.a);
  await expect.poll(projectedWidth).toBeLessThan(0.5);
  await expect.poll(lift).toBeLessThan(-50);
  await stop("#marketdata");
  await expect.poll(lift).toBeCloseTo(first, 0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(roof).not.toHaveAttribute("transform", /translate/);
  await expect(page.locator("[data-luz-hall]")).toHaveAttribute("visibility", "hidden");
});

test("bridge spans move with the cables, reverse and recover the static view", async ({ page }) => {
  await page.goto("/en/");
  const plate = page.locator(".bridge-plate");
  const beam = plate.locator(".deck-frame").last();
  const cable = plate.locator(".front-stays .bridge-cable").first();
  const initial = await cable.getAttribute("d");
  await expect(plate.locator(".bridge-cable")).toHaveCount(144);
  const track = page.locator(".bridge-track");
  await expect(track).toHaveAttribute("data-tour", "");
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await expect(beam).toHaveAttribute("opacity", "1");
  await expect(cable).not.toHaveAttribute("d", initial);
  const offset = () => beam.locator(".deck-rail").evaluate((el) => el.transform.baseVal.getItem(0).matrix.f);

  const mast = plate.locator("[data-bridge-mast]").first();
  await expect.poll(() => mast.evaluate((el) => el.transform.baseVal.getItem(0).matrix.a)).toBeLessThan(0.72);
  await expect.poll(offset).toBe(0);
  const openLayers = () =>
    track.evaluate((el) => {
      const y = scrollY + el.getBoundingClientRect().top;
      const figure = el.querySelector("figure");
      const hold = el.offsetHeight - figure.offsetHeight;
      const start = y - parseFloat(getComputedStyle(figure).top);
      window.scrollTo({ top: start + hold * 0.39, behavior: "instant" });
    });
  await openLayers();
  await expect.poll(offset).toBeGreaterThan(55);
  const pinned = (await plate.boundingBox()).y;
  await page.evaluate(() => scrollBy({ top: 100, behavior: "instant" }));
  expect((await plate.boundingBox()).y).toBeCloseTo(pinned, 0);
  await expect.poll(offset).toBeGreaterThan(55);
  // The orbit peaks before the decks settle back into the final view.
  await expect.poll(() => mast.evaluate((el) => el.transform.baseVal.getItem(0).matrix.a)).toBeLessThan(0.55);
  const deckGap = () =>
    plate.locator(".deck-lane").evaluateAll(([rear, front]) => {
      const mid = (path) => path.getPointAtLength(path.getTotalLength() / 2);
      return mid(front).y - mid(rear).y;
    });
  await expect.poll(deckGap).toBeGreaterThan(100);
  await track.evaluate((el) =>
    window.scrollTo({ top: scrollY + el.getBoundingClientRect().top - innerHeight + 85, behavior: "instant" }),
  );
  await expect(beam).toHaveAttribute("opacity", "0");
  await openLayers();
  await expect(beam).toHaveAttribute("opacity", "1");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(track).not.toHaveAttribute("data-tour", "");
  await expect(cable).toHaveAttribute("d", initial);
  await expect.poll(offset).toBe(0);
  await expect(beam).toHaveAttribute("opacity", "0");
});
