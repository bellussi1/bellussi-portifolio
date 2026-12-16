import { test, expect } from "@playwright/test";

test("archive follows pointer and scroll, then returns to a static drawing", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/archive/");
  const line = page.locator("[data-weave] path").first();
  const initial = await line.getAttribute("d");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.mouse.move(150, 380);
  await expect(line).not.toHaveAttribute("d", initial);
  await page.evaluate(() => document.documentElement.scrollTop = 350);
  await expect.poll(async () => (await line.getAttribute("d")).split(" ")[0]).not.toBe("M990");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(line).toHaveAttribute("d", initial);
  const jump = page.locator(".project-index a").last();
  await jump.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#dalibre-ecosystem")).toBeInViewport();
});
