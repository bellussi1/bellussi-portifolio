import { expect, test } from "@playwright/test";

const sections = ["atlas", "work", "experience", "approach", "contact"];
const destinations = ["#home", ...sections.map((id) => "#" + id)];

for (const [path, alternate] of [
  ["/", "/en/"],
  ["/en/", "/"],
]) {
  test(`${path} wayfinding marks only the current destination and preserves it across languages`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path);
    const header = page.locator("header");
    const home = header.locator('a[href="#home"]');
    const active = header.locator('[aria-current="location"]:visible');
    await expect(home.locator(".brand-svg svg")).toBeVisible();
    await expect(active).toHaveAttribute("href", "#home");

    const atlas = header.locator('a[href="#atlas"]:visible');
    await atlas.click();
    await expect(page).toHaveURL(path + "#atlas");
    await expect(active).toHaveAttribute("href", "#atlas");

    await header.locator("[data-lang-switch]").click();
    await expect(page).toHaveURL(alternate + "#atlas");
    await expect(active).toHaveAttribute("href", "#atlas");
    await page.goBack();
    await expect(page).toHaveURL(path + "#atlas");
    await page.goBack();
    await expect(page).toHaveURL(path);
    await expect(active).toHaveAttribute("href", "#home");
  });

  test(`${path} the logo and controls follow the content rails`, async ({ page }) => {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [
      [1366, 768],
      [1440, 900],
      [1920, 1080],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height });
      const offset = await page.evaluate(() => {
        const wordmark = document.querySelector(".masthead-brand svg");
        const inkLeft =
          wordmark.getBoundingClientRect().left +
          (wordmark.getBBox().x / wordmark.viewBox.baseVal.width) * wordmark.getBoundingClientRect().width;
        const heroLeft = document.querySelector("#hero-title").getBoundingClientRect().left;
        const toolsRight = document.querySelector(".masthead-tools").getBoundingClientRect().right;
        const readingRight = document.querySelector("#work .portfolio").getBoundingClientRect().right;
        return [Math.abs(inkLeft - heroLeft), Math.abs(toolsRight - readingRight)];
      });
      expect(offset[0]).toBeLessThanOrEqual(1);
      expect(offset[1]).toBeLessThanOrEqual(1);
    }
  });

  test(`${path} every destination remains reachable and lands in view`, async ({ page }) => {
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto(path);

      const header = page.locator("header");
      const mobile = width < 400;
      const panel = mobile ? page.locator("[data-mobile-drawer]") : header;
      if (mobile) await header.locator("[data-menu-open]").press("Enter");
      const expected = mobile ? destinations.slice(1) : destinations;
      const links = panel.locator('a[href^="#"]:visible');
      expect(await links.evaluateAll((items) => items.map((item) => item.getAttribute("href")))).toEqual(expected);

      for (const id of [...sections, "home"]) {
        if (mobile && id !== "home" && id !== sections[0]) {
          await header.locator("[data-menu-open]").press("Enter");
        }
        const link = (id === "home" ? header : panel).locator(`a[href="#${id}"]`);
        await link.press("Enter");
        await expect(page).toHaveURL(path + "#" + id);
        const section = page.locator("#" + id);
        await expect(section).toBeFocused();
        await expect(link).toHaveAttribute("aria-current", "location");
        await expect
          .poll(() =>
            section.evaluate((target) => {
              const top = target.getBoundingClientRect().top;
              const headerBottom = document.querySelector("header").getBoundingClientRect().bottom;
              const desiredTop = target.id === "home" ? 0 : headerBottom + 20;
              const root = document.scrollingElement;
              const maxScroll = root.scrollHeight - root.clientHeight;
              // The final section cannot open more space than the footer leaves.
              const expectedScroll = Math.min(window.scrollY + top - desiredTop, maxScroll);
              return Math.abs(window.scrollY - expectedScroll);
            }),
          )
          .toBeLessThanOrEqual(1);
        await expect(section.locator(id === "home" ? "h1" : "h2").first()).toBeInViewport({ ratio: 1 });
      }
    }
  });

  test(`${path} the actual language link preserves the current fragment`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path + "#work");
    const language = page.locator("[data-lang-switch]");
    await expect(language).toHaveAttribute("href", alternate + "#work");
    await page.locator("#work summary").press("Enter");
    await page.locator("#work [data-stop='racho']").press("Enter");
    await expect(language).toHaveAttribute("href", alternate + "#racho");
    await page.goBack();
    await expect(language).toHaveAttribute("href", alternate + "#work");
    await page.locator('header a[href="#contact"]').click();
    await expect(language).toHaveAttribute("href", alternate + "#contact");
  });

  test.describe(`${path} narrow header`, () => {
    test.use({ viewport: { width: 320, height: 720 } });

    test("keyboard drawer dismisses to the trigger and moves focus to an activated destination", async ({ page }) => {
      await page.goto(path);
      await page.evaluate(() => {
        document.documentElement.style.fontSize = "200%";
      });
      const open = page.locator("[data-menu-open]");
      const drawer = page.locator("[data-mobile-drawer]");
      await open.focus();
      await page.keyboard.press("Enter");
      await expect(drawer.locator("[data-menu-close]")).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(drawer).not.toBeVisible();
      await expect(open).toBeFocused();
      await expect(open).toHaveAttribute("aria-expanded", "false");

      await page.keyboard.press("Enter");
      const destination = drawer.locator('a[href="#work"]');
      await destination.focus();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(path + "#work");
      await expect(drawer).not.toBeVisible();
      await expect(page.locator("#work")).toBeFocused();
      await expect
        .poll(() => page.locator("#work").evaluate((el) => el.getBoundingClientRect().top))
        .toBeGreaterThan(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    });

    test.describe("without JavaScript", () => {
      test.use({ javaScriptEnabled: false });

      test("mobile destinations remain in the header", async ({ page }) => {
        await page.goto(path);
        await page.locator("header summary").press("Enter");
        const links = page.locator('header a[href^="#"]:visible');
        expect(await links.evaluateAll((items) => items.map((item) => item.getAttribute("href")))).toEqual(
          destinations,
        );

        for (const id of sections) {
          await page.goto(path);
          await page.locator("header summary").press("Enter");
          await page.locator(`header a[href="#${id}"]:visible`).press("Enter");
          await expect(page).toHaveURL(path + "#" + id);
          await expect(
            page
              .locator("#" + id)
              .locator("h2")
              .first(),
          ).toBeInViewport({ ratio: 0.75 });
        }
        await page.goto(path + "#contact");
        await page.locator('header a[href="#home"]').press("Enter");
        await expect(page).toHaveURL(path + "#home");
      });
    });
  });
}
