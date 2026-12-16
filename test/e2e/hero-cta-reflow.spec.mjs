import { expect, test } from "@playwright/test";

for (const [path, pdf] of [
  ["/", "/curriculo-pt.pdf"],
  ["/en/", "/curriculo-en.pdf"],
]) {
  test.describe(path + " hero controls with enlarged text", () => {
    test.use({ viewport: { width: 320, height: 720 }, hasTouch: true });
    test("all three actions stay inside the visible area and can receive touch", async ({ page }) => {
      await page.goto(path);
      await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
      await page.evaluate(() => document.fonts.ready);

      for (const href of ["#work", pdf, "#contact"]) {
        const action = page.locator('#home .actions a[href="' + href + '"]');
        await action.scrollIntoViewIfNeeded();
        const dimensions = await action.evaluate((link) => {
          const rect = link.getBoundingClientRect();
          const clipping = link.closest(".stage").getBoundingClientRect();
          const left = Math.max(clipping.left, 0);
          const right = Math.min(clipping.right, window.innerWidth);
          const hit = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2);
          return {
            cutLeft: Math.max(0, left - rect.left),
            cutRight: Math.max(0, rect.right - right),
            receivesTouch: link.contains(hit),
          };
        });
        expect.soft(dimensions, href).toEqual({ cutLeft: 0, cutRight: 0, receivesTouch: true });
      }
      expect(test.info().errors).toHaveLength(0);
      await page.locator('#home .actions a[href="#contact"]').tap();
      await expect(page).toHaveURL(path + "#contact");
    });
  });
}

test.describe("hero actions do not require JavaScript", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  test("desktop keeps each action visible in the opening frame", async ({ page }) => {
    await page.goto("/");
    const actions = page.locator("#home .actions a");
    await expect(actions).toHaveCount(3);
    for (const action of await actions.all()) await expect(action).toBeInViewport({ ratio: 1 });
  });
});
