import { expect, test } from "@playwright/test";

const locales = [
  ["/", "Ver o código do Acervo USP", "Ver o código do portfólio"],
  ["/en/", "View Acervo USP source", "View portfolio source"],
];

for (const [url, firstLabel, lastLabel] of locales) {
  test(`approach evidence is readable without JavaScript on ${url}`, async ({ browser }) => {
    const page = await browser.newPage({
      javaScriptEnabled: false,
      viewport: { width: 320, height: 720 },
    });
    try {
      await page.goto(url + "#approach");
      const approach = page.locator("#approach");
      await expect(approach.getByRole("button")).toHaveCount(0);
      const notes = approach.locator("[data-level-panel]");
      await expect(notes).toHaveCount(5);
      for (const note of await notes.all()) await expect(note.getByRole("heading")).toBeVisible();
      await expect(approach.getByRole("link", { name: firstLabel })).toBeVisible();
      await expect(approach.getByRole("link", { name: lastLabel })).toBeVisible();
    } finally {
      await page.close();
    }
  });

  test(`keyboard selection surfaces the matching approach evidence on ${url}`, async ({ page }) => {
    await page.goto(url + "#approach");
    const approach = page.locator("#approach");
    const controls = approach.getByRole("button");
    await expect(approach.getByRole("link", { name: firstLabel })).toBeVisible();
    await controls.first().press("End");
    await expect(controls.last()).toHaveAttribute("aria-pressed", "true");
    await expect(controls.last()).toBeFocused();
    await expect(approach.getByRole("link", { name: lastLabel })).toBeVisible();
    await expect(approach.getByRole("link", { name: firstLabel })).toHaveCount(0);
    await expect(approach.locator('[data-floor="4"]')).toHaveClass(/active/);
  });
}
