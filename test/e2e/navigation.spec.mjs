import { expect, test } from "@playwright/test";

const sizes = [
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
  [768, 1024],
  [390, 844],
  [320, 720],
];

async function openProject(page, touch) {
  const link = page.locator("#work ol [data-stop]").nth(1);
  const panel = page.locator(await link.getAttribute("href"));
  if (touch) await link.tap();
  else await link.press("Enter");
  await expect(panel).toBeVisible();
  await expect(panel.locator("h3 a")).toHaveAttribute("href", /^https:\/\//);
  const image = panel.locator("img");
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate((el) => el.naturalWidth)).toBeGreaterThan(0);
}

for (const [locale, path] of [
  ["pt", "/"],
  ["en", "/en/"],
]) {
  test.describe(locale, () => {
    test("native navigation, language and keyboard preview", async ({ page, browserName, request }) => {
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(path);
      const skip = page.locator('a[href="#main"]');
      // WebKit on Windows skips anchors with the default tab settings.
      if (browserName === "webkit") await skip.focus();
      else await page.keyboard.press("Tab");
      await expect(skip).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page.locator("#main")).toBeFocused();
      const links = await page.locator("a[href]").evaluateAll((anchors) => anchors.map((a) => a.getAttribute("href")));
      for (const link of new Set(links)) {
        if (link.startsWith("#")) await expect(page.locator(link)).toHaveCount(1);
        if (link.startsWith("/")) expect((await request.get(link)).ok(), link).toBeTruthy();
      }
      await page.locator('header a[href="#atlas"]:visible').first().click();
      await expect(page).toHaveURL(path + "#atlas");
      await page.goBack();
      await expect(page).toHaveURL(path + "#main");
      const tabs = page.locator("[data-atlas-tabs] [role=tab]");
      await tabs.first().press("ArrowRight");
      await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
      const node = page.locator("[data-node]").nth(1);
      await node.press("Enter");
      await expect(node).toHaveAttribute("aria-pressed", "true");
      await openProject(page, false);
      await page.locator("[data-theme-toggle]:visible").first().click();
      await page.locator("[data-lang-switch]:visible").first().click();
      await expect.poll(() => new URL(page.url()).pathname).toBe(locale === "pt" ? "/en/" : "/");
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
      expect(errors).toEqual([]);
    });

    test("reflow, increased text and immediate hero links", async ({ page }) => {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      for (const [width, height] of sizes) {
        await page.setViewportSize({ width, height });
        for (const scale of [100, 200]) {
          await page.evaluate((size) => {
            document.documentElement.style.fontSize = size + "%";
          }, scale);
          await expect
            .poll(() => page.evaluate(() => document.documentElement.scrollWidth), {
              message: `${width}px at ${scale}% root font size`,
            })
            .toBeLessThanOrEqual(width);
          if (width >= 1366 && scale === 100) {
            for (const selector of ["h1", 'a[href="#contact"]', 'a[href$=".pdf"]']) {
              await expect(page.locator("#home " + selector).first()).toBeInViewport({ ratio: 1 });
            }
          }
        }
      }
    });

    test.describe("touch", () => {
      test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });
      test("drawer and project gallery", async ({ page }) => {
        await page.goto(path);
        await page.locator("[data-menu-open]").tap();
        await page.locator('[data-mobile-drawer] a[href="#atlas"]').tap();
        await expect(page).toHaveURL(path + "#atlas");
        const tab = page.locator("[data-atlas-tabs] [role=tab]").nth(1);
        await tab.tap();
        await expect(tab).toHaveAttribute("aria-selected", "true");
        await openProject(page, true);
      });
    });

    test.describe("static HTML", () => {
      test.use({ javaScriptEnabled: false });
      test("content stays accessible", async ({ page }) => {
        await page.goto(path);
        await expect(page.locator("h1")).toContainText(/Enzo\s*Bellussi/i);
        await expect(page.locator(`a[href="/curriculo-${locale}.pdf"]:visible`).first()).toBeVisible();
        for (const id of ["atlas", "experience", "work", "approach", "about", "contact"]) {
          await expect(page.locator("#" + id)).toBeVisible();
        }
      });
    });
  });
}
