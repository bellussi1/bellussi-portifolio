import { expect, test } from "@playwright/test";

for (const [locale, path] of [
  ["pt", "/"],
  ["en", "/en/"],
]) {
  test(`contact links and CVs remain reachable (${locale})`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("#about")).toHaveCount(0);
    const contact = page.locator("#contact");
    await expect(contact.locator("a[href^='mailto:']")).toHaveCount(1);
    await expect(contact.getByRole("link", { name: "LinkedIn" })).toBeVisible();
    await expect(contact.getByRole("link", { name: "GitHub" })).toBeVisible();
    await expect(contact.locator("a[download]")).toHaveAttribute("href", `/curriculo-${locale}.pdf`);
    await expect(page.locator(".site-footer a[download]")).toHaveCount(2);
  });
}

test.describe("static small-screen fallback", () => {
  test.use({ javaScriptEnabled: false, reducedMotion: "reduce", viewport: { width: 320, height: 750 } });
  test("bridge remains assembled and email remains actionable without scripting at 320px", async ({ page }) => {
    await page.goto("/#contact");
    const bridge = page.locator("#contact [data-contact-bridge] svg");
    await expect(bridge).toBeVisible();
    await expect(bridge.locator(".bridge-cable").first()).toHaveCSS("stroke-dashoffset", "0px");
    await expect(page.locator("#contact a[href^='mailto:']")).toBeVisible();
    await expect(page.locator("#contact [data-copy-email]")).toBeHidden();
    expect(
      await page.locator("#contact").evaluate((section) => section.scrollWidth - section.clientWidth),
    ).toBeLessThanOrEqual(1);
  });
});

test("contact and footer have no horizontal overflow at 320px and 200% text", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 750 });
  await page.goto("/#contact");
  await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  for (const selector of ["#contact", ".site-footer"]) {
    expect(
      await page.locator(selector).evaluate((section) => section.scrollWidth - section.clientWidth),
    ).toBeLessThanOrEqual(1);
  }
});

test("bridge assembles once on arrival and then rests", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const bridge = page.locator("[data-contact-bridge]");
  await expect(bridge).toHaveAttribute("data-bridge-state", "still");
  await bridge.scrollIntoViewIfNeeded();
  await expect(bridge).toHaveAttribute("data-bridge-state", "assembling");
  await expect(bridge).toHaveAttribute("data-bridge-state", "settled");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await bridge.scrollIntoViewIfNeeded();
  await expect(bridge).toHaveAttribute("data-bridge-state", "settled");
});

test("contact ends on the crossing roads and a compact set of footer jumps", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#contact");
  await expect(page.locator("[data-bridge-deck]")).toHaveCount(2);
  await expect(page.locator("[data-bridge-mast]")).toHaveCount(2);
  await expect(page.locator(".site-footer nav a")).toHaveCount(2);
  await expect(page.locator(".site-footer .footer-copyright")).toHaveCount(1);
  const art = await page.locator(".bridge-plate").boundingBox();
  expect(art.width).toBeGreaterThan(1250);
  expect(art.height).toBeGreaterThan(440);
  const cable = page.locator(".bridge-plate .bridge-cable").first();
  await expect(cable).toHaveCSS("stroke-width", "1px");
  await expect(cable).toHaveCSS("vector-effect", "non-scaling-stroke");
  await expect(cable).toHaveCSS("stroke-dasharray", "none");
});
