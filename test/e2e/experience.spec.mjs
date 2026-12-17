import { expect, test } from "@playwright/test";

test("current professional work comes first, with stable role and CV links", async ({ page }) => {
  for (const [path, pdf] of [
    ["/", "/curriculo-pt.pdf"],
    ["/en/", "/curriculo-en.pdf"],
  ]) {
    await page.goto(path + "#experience");
    const chapter = page.locator("#experience");
    const headings = chapter.getByRole("article").locator("h3");
    await expect(headings).toHaveText(["MarketData", "Banco do Brasil", /Ciência da Computação|Computer Science/]);
    const stops = chapter.locator("[data-station]");
    await expect(stops.first()).toHaveAttribute("href", "#marketdata");
    await stops.first().press("ArrowDown");
    await expect(stops.last()).toBeFocused();
    await stops.last().press("Enter");
    await expect(page).toHaveURL(path + "#banco-do-brasil");
    await expect(chapter.locator("a[download]")).toHaveAttribute("href", pdf);
  }
});

test("the train follows the visible experience in both directions", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const chapter = page.locator("#experience");
  const currentStop = chapter.locator("[data-station][aria-current]");
  const train = chapter.locator(".luz .train");
  const pose = () => train.evaluate((el) => el.getBoundingClientRect().x);

  await page.locator("#marketdata").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await expect(currentStop).toHaveText(/MarketData/);
  const marketdata = await pose();

  await page.locator("#banco-do-brasil").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await expect(currentStop).toHaveText(/Banco do Brasil/);
  await expect.poll(pose).toBeGreaterThan(marketdata + 40);

  await page.locator("#marketdata").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await expect(currentStop).toHaveText(/MarketData/);
  await expect.poll(pose).toBeCloseTo(marketdata, 0);
});

test("both experiences stay readable and linked on a narrow screen without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    reducedMotion: "reduce",
    viewport: { width: 320, height: 760 },
  });
  try {
    const page = await context.newPage();
    await page.goto(new URL("/#experience", baseURL).href);
    const stops = page.locator("#experience [data-station]");
    await expect(stops).toHaveCount(2);
    await stops.last().click();
    await expect(page).toHaveURL(/#banco-do-brasil$/);
    await expect(page.getByRole("heading", { name: "Banco do Brasil", exact: true })).toBeVisible();
  } finally {
    await context.close();
  }
});

test("motion reduction keeps the train still without changing the current stop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const activateStop = (id) => page.locator(id).evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  const currentStop = page.locator("#experience [data-station][aria-current]");
  const trainPose = () => page.locator("#experience .train").evaluate((el) => getComputedStyle(el).transform);

  await activateStop("#marketdata");
  await expect(currentStop).toHaveText(/MarketData/);
  const firstPose = await trainPose();
  await activateStop("#banco-do-brasil");
  await expect(currentStop).toHaveText(/Banco do Brasil/);
  expect(await trainPose()).toBe(firstPose);
});

test("a 320px view at 200% text keeps experience links and content within the page", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto("/en/#experience");
  await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
  const chapter = page.locator("#experience");
  const maxRight = await chapter.evaluate((block) =>
    Math.max(...Array.from(block.querySelectorAll("h2, h3, p, a")).map((el) => el.getBoundingClientRect().right)),
  );
  expect(maxRight).toBeLessThanOrEqual(320);
  await expect(chapter.getByRole("link", { name: "Download resume" })).toBeVisible();
  const textOverflow = await chapter.evaluate((block) =>
    Array.from(block.querySelectorAll("h2, h3, p, a"))
      .filter((el) => el.scrollWidth > el.clientWidth + 1)
      .map((el) => el.textContent?.trim()),
  );
  expect(textOverflow).toEqual([]);
});

test("professional cases lead with distinct outcomes and concrete evidence", async ({ page }) => {
  await page.goto("/#experience");
  const marketdata = page.locator("#marketdata");
  const bank = page.locator("#banco-do-brasil");
  await expect(marketdata.getByRole("heading", { level: 4 })).toHaveText(/Arquitetura.*SPAs.*produção/);
  await expect(bank.getByRole("heading", { level: 4 })).toHaveText(/Refatoração.*portal.*operações internacionais/);
  await expect(marketdata).toContainText(/ASP.NET MVC.*GitLab/s);
  await expect(bank).toContainText(/Negócios Internacionais.*microsserviços.*Node.js/s);
});

test("the small-screen index explains both roles before the station illustration", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#experience");
  const chapter = page.locator("#experience");
  const stops = chapter.locator("[data-station]");
  await expect(stops.first()).toContainText(/MarketData.*corporativo em produção/s);
  await expect(stops.last()).toContainText(/Banco do Brasil.*portal de operações internacionais/is);
  const order = await chapter.evaluate(
    (el) =>
      el.querySelector(".directory").getBoundingClientRect().bottom <=
      el.querySelector(".station").getBoundingClientRect().top,
  );
  expect(order).toBe(true);
});

test("Luz includes an explicitly schematic station plan and source links", async ({ page }) => {
  await page.goto("/#experience");
  const references = page.locator("#experience details");
  await references.locator("summary").press("Enter");
  await expect(references).toHaveAttribute("open", "");
  await expect(references.getByText("Esquema de implantação, sem escala")).toBeVisible();
  await expect(references.getByRole("link", { name: /Plantas.*FAU/ })).toHaveAttribute("href", /fau\.usp\.br/);
  await expect(references.getByRole("link", { name: /Mapa oficial/ })).toHaveAttribute("href", /metro\.sp\.gov\.br/);
});

test("each role holds during the station tour and flows normally with reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#marketdata");
  const article = page.locator("#marketdata");
  await expect(article).toHaveAttribute("data-hold", "");
  const content = article.locator(".career-content");
  const slack = () => article.evaluate((el) => el.offsetHeight - el.firstElementChild.offsetHeight);
  await expect.poll(slack).toBeGreaterThan(300);
  await article.evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  // Move past the anchor scroll margin before measuring the sticky interval.
  await page.evaluate(() => scrollBy({ top: 72, behavior: "instant" }));
  const start = (await content.boundingBox()).y;
  await page.evaluate(() => scrollBy({ top: 180, behavior: "instant" }));
  await expect.poll(async () => (await content.boundingBox()).y).toBeCloseTo(start, 0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(slack).toBe(0);
});
