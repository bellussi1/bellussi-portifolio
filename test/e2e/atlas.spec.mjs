import { expect, test } from "@playwright/test";

for (const [path, cta, disclosure, layers] of [
  ["/", "Explorar o ATLAS", "Como construí", ["Explorar", "Conectar", "Verificar"]],
  ["/en/", "Explore ATLAS", "How I built it", ["Explore", "Connect", "Verify"]],
]) {
  test(`${path} ATLAS explains the whole product in one scene and opens the technical details on demand`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path + "#atlas");
    await page.evaluate(() => document.fonts.ready);
    const atlas = page.locator("#atlas");
    await expect(atlas.getByRole("heading", { name: "ATLAS", level: 2, exact: true })).toBeVisible();
    const link = atlas.getByRole("link", { name: cta });
    await expect(link).toHaveAttribute("href", "https://atlas.bellussi.dev/");
    await expect(link).toBeInViewport({ ratio: 1 });
    await expect(atlas.locator(".layer-map strong")).toHaveText(layers);
    await expect(atlas.locator(".metrics-grid, [data-atlas-graph]")).toHaveCount(0);
    await expect(atlas.locator(".stats dd")).toHaveCount(2);
    await expect(atlas.locator(".stats time")).toHaveAttribute("datetime", "2026-12-01");
    await expect(atlas.getByRole("link", { name: "CC BY-SA 4.0" })).toBeVisible();
    await expect(atlas.locator(".district")).toHaveCSS("pointer-events", "none");
    const layer = atlas.locator(".layer").first();
    await layer.locator("summary").click();
    await expect(layer.locator('a[href="https://atlas.bellussi.dev/leituras"]')).toBeVisible();
    await layer.locator("summary").click();
    expect(await atlas.evaluate((el) => el.offsetHeight)).toBeLessThan(900);
    await expect(atlas.locator("img")).toHaveAttribute("loading", "lazy");
    await expect.poll(() => atlas.locator("img").evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);

    const details = atlas.locator("details#atlas-faq");
    const summary = details.locator("summary");
    await expect(summary).toContainText(disclosure);
    await expect(details).not.toHaveAttribute("open", "");
    await expect(details.locator("[data-atlas-chapter]").first()).toBeHidden();
    await summary.focus();
    await page.keyboard.press("Enter");
    await expect(details).toHaveAttribute("open", "");
    await expect(summary).toBeFocused();
    await expect(details.locator("[data-atlas-chapter]").first()).toBeVisible();
    await expect(details.locator('a[href="https://github.com/bellussi1/ATLAS"]')).toBeVisible();
    await page.keyboard.press("Space");
    await expect(details).not.toHaveAttribute("open", "");
  });

  test.describe(`${path} ATLAS mobile without scripts`, () => {
    test.use({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false, reducedMotion: "reduce" });
    test("the project link reflows at 200% text size and custom spacing", async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 720 });
      await page.goto(path + "#atlas");
      const link = page.locator("#atlas").getByRole("link", { name: cta });
      await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
      await expect.poll(() => page.evaluate(() => document.fonts.status)).toBe("loaded");

      for (const spaced of [false, true]) {
        if (spaced) {
          await link.evaluate((anchor) => {
            anchor.style.setProperty("line-height", "1.5", "important");
            anchor.style.setProperty("letter-spacing", "0.12em", "important");
            anchor.style.setProperty("word-spacing", "0.16em", "important");
          });
        }
        await link.focus();
        await expect(link).toBeFocused();
        const measured = await link.evaluate((anchor) => {
          const range = document.createRange();
          const contents = Array.from(anchor.querySelectorAll("span"))
            .flatMap((part) => {
              range.selectNodeContents(part);
              return Array.from(range.getClientRects());
            })
            .filter(({ width }) => width > 0);
          const box = anchor.getBoundingClientRect();
          return {
            left: box.left,
            right: box.right,
            textLeft: Math.min(...contents.map((rect) => rect.left)),
            textRight: Math.max(...contents.map((rect) => rect.right)),
            textRuns: contents.length,
            viewport: document.documentElement.clientWidth,
          };
        });
        test.info().annotations.push({
          type: spaced ? "custom spacing" : "default spacing",
          description: JSON.stringify(measured),
        });
        expect(measured.left).toBeGreaterThan(0);
        expect(measured.right).toBeLessThan(measured.viewport);
        expect(measured.textRuns).toBeGreaterThanOrEqual(2);
        expect(measured.textLeft).toBeGreaterThanOrEqual(measured.left);
        expect(measured.textRight).toBeLessThanOrEqual(measured.right);
      }
    });

    test("its project link and technical details are native", async ({ page }) => {
      await page.goto(path + "#atlas");
      const atlas = page.locator("#atlas");
      await expect(atlas.getByRole("link", { name: cta })).toBeInViewport();
      const summary = atlas.locator("details#atlas-faq > summary");
      await summary.click();
      await expect(atlas.locator("[data-atlas-chapter]").first()).toBeVisible();
      await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
      await page.setViewportSize({ width: 320, height: 720 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    });
  });
}

test("the projected MASP keeps a clear span and fits the same stage at narrow and wide widths", async ({ page }) => {
  for (const [width, height] of [
    [1440, 900],
    [1920, 1080],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/#atlas");
    const geometry = await page.locator("#atlas .museum").evaluate((svg) => {
      const polygon = (part) => {
        const points = svg.querySelector(`[data-masp-face="${part}"]`)?.points;
        return points ? Array.from(points, ({ x, y }) => [x, y]) : [];
      };
      const front = polygon("front");
      const side = polygon("side");
      const footing = polygon("plaza");
      const box = svg.getBoundingClientRect();
      const frame = svg.parentElement.querySelector(".preview-frame").getBoundingClientRect();
      const view = svg.viewBox.baseVal;
      return {
        front,
        side,
        footing,
        gutter: [frame.left - box.left, box.right - frame.right, frame.top - box.top, box.bottom - frame.bottom],
        aspect: box.width / box.height,
        viewAspect: view.width / view.height,
        overflow: document.documentElement.scrollWidth,
      };
    });
    expect(geometry.front).toHaveLength(4);
    expect(geometry.side).toHaveLength(4);
    expect(geometry.footing).toHaveLength(4);
    // The two facades meet at exactly the same projected corners.
    expect(geometry.side[0]).toEqual(geometry.front[1]);
    expect(geometry.side[3]).toEqual(geometry.front[2]);
    const sideRatio = (geometry.side[1][0] - geometry.side[0][0]) / (geometry.front[1][0] - geometry.front[0][0]);
    expect(sideRatio).toBeGreaterThan(0.07);
    expect(sideRatio).toBeLessThan(0.3);
    const frontLeftHeight = geometry.front[3][1] - geometry.front[0][1];
    const frontRightHeight = geometry.front[2][1] - geometry.front[1][1];
    expect(frontRightHeight / frontLeftHeight).toBeGreaterThan(1.1);
    expect(Math.min(...geometry.gutter)).toBeGreaterThan(0);
    expect(geometry.aspect).toBeCloseTo(geometry.viewAspect, 2);
    expect(geometry.overflow).toBeLessThanOrEqual(width);
  }
});
