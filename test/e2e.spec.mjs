import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { env } from "node:process";

const paths = ["/", "/en/", "/archive/", "/en/archive/"];

for (const path of paths) {
  const en = path.startsWith("/en/");
  const locale = en ? "en" : "pt";
  const base = en ? "/en/" : "/";
  const archive = path.endsWith("archive/");
  const destination = archive ? base : base + "archive/";

  test(`navigation and reflow ${path}`, async ({
    page,
    request,
    browserName,
  }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(path);
    // WebKit on Windows skips anchors with its default keyboard settings.
    if (browserName === "webkit") await page.locator('a[href="#main"]').focus();
    else await page.keyboard.press("Tab");
    await expect(page.locator('a[href="#main"]')).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main")).toBeFocused();
    const branch = page.locator(".knowledge-map details").nth(1);
    await branch.locator("summary").press("Enter");
    await expect(branch.locator("a")).toBeVisible();
    const tabs = page.locator("[data-atlas-tabs] [role=tab]");
    await tabs.first().press("ArrowRight");
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    const question = page.locator("[data-atlas-question]").first();
    await question.press("Enter");
    await expect(page.locator("#atlas-answer")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(question).toBeFocused();
    await page.evaluate(() => document.fonts.ready);
    for (const width of [2560, 1280, 768, 320]) {
      await page.setViewportSize({ width, height: 820 });
      for (const zoom of [100, 200]) {
        await page.evaluate((size) => {
          document.documentElement.style.fontSize = size + "%";
        }, zoom);
        await expect
          .poll(
            () => page.evaluate(() => document.documentElement.scrollWidth),
            { message: `${width}px with ${zoom}% root text` },
          )
          .toBeLessThanOrEqual(width);
      }
    }
    const links = await page
      .locator("a[href]")
      .evaluateAll((anchors) => anchors.map((a) => a.getAttribute("href")));
    for (const link of new Set(links)) {
      if (link.startsWith("#")) await expect(page.locator(link)).toHaveCount(1);
      else if (link.startsWith("/"))
        expect((await request.get(link)).ok(), link).toBeTruthy();
    }
    await page.goto(path + "#atlas");
    await page.locator("[data-theme-toggle]:visible").first().click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    const edition = page.locator("a[data-edition]:visible").first();
    await edition.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(destination + "#atlas");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.goBack();
    await expect(page).toHaveURL(path + "#atlas");
    await page.locator("[data-lang-switch]:visible").first().click();
    await expect
      .poll(() => new URL(page.url()).pathname)
      .toBe((en ? "/" : "/en/") + (archive ? "archive/" : ""));
    expect(errors).toEqual([]);
  });

  test(`static content ${path}`, async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled: false });
    await page.goto(path);
    await expect(page.locator("h1")).toContainText(/Enzo\s*Bellussi/i);
    await expect(
      page.locator(`a[href="/curriculo-${locale}.pdf"]:visible`).first(),
    ).toBeVisible();
    await expect(page.locator("#contact")).toBeVisible();
    await expect(
      page.locator(`a[data-edition][href="${destination}"]`).first(),
    ).toBeVisible();
    await page.close();
  });

  for (const width of [320, 1440]) {
    test.describe(`${width}px`, () => {
      test.use({ hasTouch: width === 320, viewport: { width, height: 900 } });
      test(`axe and appearance ${path}`, async ({ page, browserName }) => {
        test.skip(browserName !== "chromium");
        await page.goto(path);
        for (const theme of ["dark", "light"]) {
          await expect(page.locator("html")).toHaveAttribute(
            "data-theme",
            theme,
          );
          const { violations } = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
            .analyze();
          expect
            .soft(
              violations.map((v) => [v.id, ...v.nodes.map((n) => n.target)]),
            )
            .toEqual([]);
          if (env.VISUAL === "1") {
            await expect(page).toHaveScreenshot(
              `${locale}-${archive ? "archive" : "sp"}-${width}-${theme}.png`,
              { animations: "disabled", maxDiffPixelRatio: 0.001 },
            );
          }
          if (theme === "dark") {
            const button = page.locator("[data-theme-toggle]:visible").first();
            if (width === 320) await button.tap();
            else await button.click();
          }
        }
      });
    });
  }
}
