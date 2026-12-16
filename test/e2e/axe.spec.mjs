import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const path of ["/", "/en/"]) {
  for (const width of [320, 1440]) {
    test.describe(`${path} at ${width}px`, () => {
      test.use({ hasTouch: width === 320, viewport: { width, height: 900 } });

      test("both themes pass automated WCAG checks", async ({ page }) => {
        await page.goto(path);
        for (const theme of ["dark", "light"]) {
          await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
          const { violations } = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
            .analyze();
          expect
            .soft(
              violations.map(({ id, nodes }) => ({
                id,
                targets: nodes.map((node) => node.target),
                reason: nodes[0].failureSummary,
              })),
              theme,
            )
            .toEqual([]);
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
