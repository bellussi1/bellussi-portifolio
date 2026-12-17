import { expect, test } from "@playwright/test";

const report = "https://github.com/bellussi1/acervo-usp/blob/main/assets/pos-feira-2026/acervo-usp-metricas.pdf";
const projects = [
  ["acervo-usp", "https://acervousp.bellussi.dev"],
  ["racho", "https://racho.bellussi.dev"],
  ["koreader", "https://github.com/bellussi1/koreader-ecosystem"],
];

test("the front page presents dated evidence, a direct project link and no minimap", async ({ page }) => {
  await page.goto("/#work");
  const work = page.locator("#work");
  await expect(work.locator(".project-map, img[src^='/maps/']")).toHaveCount(0);
  const frontPage = work.locator("#acervo-usp");
  for (const value of ["65 mil", "130 mil", "2.309"])
    await expect(frontPage.getByText(value, { exact: false }).first()).toBeVisible();
  await expect(frontPage.locator(`a[href="${report}"]`)).toBeVisible();
  await expect(frontPage.locator(`a[href="${projects[0][1]}"]`)).toBeVisible();
  await work.locator("summary").click();
  await expect(
    work.getByRole("navigation", { name: "Nesta edição" }).getByRole("link", { name: /Rachô/ }),
  ).toHaveAttribute("href", "#racho");
  await expect(work.locator('a[href="https://github.com/djyde/dalibre/pull/31"]')).toBeVisible();
});

test("turning a page updates the URL, focus, and the selected issue entry", async ({ page }) => {
  await page.goto("/en/#work");
  const list = page.getByRole("navigation", { name: "In this issue" });
  await list.locator("summary").press("Enter");
  const racho = list.getByRole("link", { name: /Rachô/ });
  await racho.press("Enter");
  await expect(page).toHaveURL(/#racho$/);
  await expect(page.locator("#racho h3")).toBeFocused();
  await expect(page.locator("#racho")).toContainText("R$45");
  await expect(page.locator("#acervo-usp")).toBeHidden();
  await list.locator("summary").press("Enter");
  await expect(racho).toHaveAttribute("aria-current", "true");
  await list.getByRole("link", { name: /KOReader Ecosystem/ }).focus();
  await expect(page.locator("#racho")).toBeVisible();
  await page
    .locator("#work .pager")
    .getByRole("link", { name: /Next\s+KOReader Ecosystem/ })
    .click();
  await expect(page).toHaveURL(/#koreader$/);
  await expect(page.locator("#koreader h3")).toBeFocused();
  await page.goBack();
  await expect(page.locator("#racho")).toBeVisible();
  await page.reload();
  await expect(page.locator("#racho")).toBeVisible();
});

test("a cold article link lands below the masthead and survives an external round trip", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const external = "https://racho.bellussi.dev/";
  await page.route(external, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<!doctype html><title>Project link fixture</title>",
    }),
  );

  await page.goto("/#racho");
  await page.evaluate(() => document.fonts.ready);
  const article = page.locator("#racho");
  const title = article.locator("h3");
  await expect
    .poll(() =>
      article.evaluate((el) => {
        const masthead = document.querySelector(".masthead");
        return Math.abs(el.getBoundingClientRect().top - masthead.getBoundingClientRect().bottom - 20);
      }),
    )
    .toBeLessThanOrEqual(2);
  await expect(title).toBeInViewport({ ratio: 1 });
  const before = (await title.boundingBox()).y;

  await article.locator("[data-project-cta]").press("Enter");
  await expect(page).toHaveURL(external);
  await page.goBack();
  await expect(page).toHaveURL(/\/#racho$/);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("#acervo-usp")).toBeHidden();
  await expect(title).toBeInViewport({ ratio: 1 });
  // Chromium may restore this position 3 CSS pixels from the original after a real navigation.
  // The browser still owns restoration; the active story and its focus must stay in view.
  await expect.poll(async () => Math.abs((await title.boundingBox()).y - before)).toBeLessThanOrEqual(4);
  await expect.poll(() => article.evaluate((el) => el.contains(document.activeElement))).toBeTruthy();
});

test.describe("static issue on a narrow screen", () => {
  test.use({ javaScriptEnabled: false, hasTouch: true, viewport: { width: 320, height: 720 } });

  test("prints every article and destination, with no JavaScript required", async ({ page }) => {
    await page.goto("/#work");
    const work = page.locator("#work");
    for (const [id, href] of projects) {
      const article = work.locator(`#${id}`);
      await expect(article).toBeVisible();
      await expect(article.locator(`a[href="${href}"]`)).toBeVisible();
    }
    await work.locator("summary").tap();
    await work.getByRole("navigation", { name: "Nesta edição" }).getByRole("link", { name: /Rachô/ }).tap();
    await expect(page).toHaveURL(/#racho$/);
    expect(
      await work.evaluate((el) => {
        document.documentElement.style.fontSize = "200%";
        return el.scrollWidth;
      }),
    ).toBe(320);
  });
});

test.describe("paper fold", () => {
  test.use({ reducedMotion: "no-preference", viewport: { width: 1440, height: 900 } });

  test("the page edge follows forward and backward turns, including keyboard, but not history", async ({ page }) => {
    await page.goto("/en/#acervo-usp");
    const work = page.locator("#work");
    await expect(work.locator("[data-turn]")).toHaveCount(0);
    const racho = work.locator("#racho");
    const front = work.locator("#acervo-usp");
    const pager = work.locator(".pager");
    await pager.getByRole("link", { name: /Next\s+Rachô/ }).click();
    await expect(racho).toHaveAttribute("data-turn", "forward");
    await expect(racho.locator("h3")).toBeFocused();
    await expect(front).toHaveAttribute("inert", "");
    await expect(front).toHaveCSS("animation-name", "turn-sheet");
    await expect(pager).toHaveCSS("transform", "none");
    await expect(front).toBeHidden();
    await pager.getByRole("link", { name: /Previous\s+Acervo USP/ }).click();
    await expect(front).toHaveAttribute("data-turn", "backward");
    await page.goBack();
    await expect(racho).toBeVisible();
    await expect(work.locator("[data-turn]")).toHaveCount(0);
    await racho.locator("h3").press("ArrowRight");
    await expect(work.locator("#koreader h3")).toBeFocused();
    await expect(work.locator("#koreader")).toHaveAttribute("data-turn", "forward");
  });

  test("the visual fold is respects reduced motion and works on narrow screens", async ({ page }) => {
    for (const [width, motion] of [
      [1440, "reduce"],
      [390, "no-preference"],
    ]) {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: motion });
      await page.goto("/#work");
      await page.locator("#work [data-page-next]").click();
      const racho = page.locator("#racho");
      await expect(racho.locator("h3")).toBeFocused();
      await expect(page.locator("[data-leaving]")).toHaveCount(motion === "reduce" ? 0 : 1);
    }
  });
});

test("the issue uses the portfolio type and foregrounds full-size page controls", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#work");
  const pager = page.locator("#work .pager");
  const families = await page
    .locator("#acervo-usp h3, #acervo-usp .description, #acervo-usp [data-project-cta], #work [data-page-next]")
    .evaluateAll((items) => items.map((item) => getComputedStyle(item).fontFamily));
  expect(families).toHaveLength(4);
  for (const family of families) expect(family).toMatch(/^"?Bricolage Grotesque/);

  await expect(pager.getByText("Página 1 de 3", { exact: true })).toBeInViewport();
  const next = pager.getByRole("link", { name: /Próxima.*Rachô/ });
  await expect(next).toHaveAttribute("href", "#racho");
  const control = await next.boundingBox();
  expect(control.height).toBeGreaterThanOrEqual(56);
  expect(control.width).toBeGreaterThanOrEqual(140);
  await next.click();
  await expect(page.locator("#racho h3")).toHaveText("Divida sem perder nenhum centavo");
  await expect(pager.getByText("Página 2 de 3", { exact: true })).toBeVisible();

  const foot = page.locator("#work .edition-foot");
  await expect(foot.locator('[aria-current="page"]')).toHaveText(/Rachô/);
  await foot
    .getByRole("link", { name: /KOReader Ecosystem/ })
    .first()
    .click();
  await expect(page).toHaveURL(/#koreader$/);
  await expect(foot.locator('[aria-current="page"]')).toHaveText(/KOReader Ecosystem/);

  await page.setViewportSize({ width: 320, height: 720 });
  await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  const overflow = await page.locator("#work").evaluate((el) => el.scrollWidth - el.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
