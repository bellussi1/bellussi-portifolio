import { test, expect } from "@playwright/test";

test.use({ reducedMotion: "no-preference", viewport: { width: 1440, height: 900 } });

test("pinned scene progress follows native scrolling in both directions", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const pinned = page.locator("[data-scene][data-pin]");
  expect(await pinned.count()).toBeGreaterThanOrEqual(2);
  for (const scene of await pinned.all()) {
    const [top, span] = await scene.evaluate((el) => [
      el.getBoundingClientRect().top + scrollY,
      el.offsetHeight - innerHeight,
    ]);
    expect(span).toBeGreaterThan(0);
    const geometry = new Map();
    for (const progress of [0, 0.25, 0.5, 0.75, 1, 0.5, 0]) {
      await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), top + progress * span);
      await expect
        .poll(() =>
          scene.evaluate((el) =>
            el.id === "home"
              ? Math.max(0, scrollY / (el.offsetHeight - innerHeight))
              : parseFloat(getComputedStyle(el).getPropertyValue("--p")),
          ),
        )
        .toBeCloseTo(progress, 1);
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const pose = await scene.evaluate((el) => {
        const parts = el.querySelectorAll(".floor, .slab, [data-node]");
        return Array.from(parts, (part) => {
          const { transform, translate, left, top } = getComputedStyle(part);
          return [transform, translate, left, top].join("/");
        }).join(";");
      });
      if (geometry.has(progress)) expect(pose).toBe(geometry.get(progress));
      geometry.set(progress, pose);
    }
    if ((await scene.getAttribute("id")) === "home") {
      expect(new Set(geometry.values()).size).toBe(4);
      expect(geometry.get(0.75)).toBe(geometry.get(1));
    } else expect(new Set(geometry.values()).size).toBe(5);
  }
});

test("page-spanning decorative river is absent", async ({ page }) => {
  for (const path of ["/", "/en/"]) {
    await page.goto(path);
    await expect(page.locator("[data-river], [data-river-path]")).toHaveCount(0);
  }
});

test("Copan turns around the arcade and opens without covering the résumé", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const model = page.locator("#home [data-copan]");
  await expect(model).toHaveCount(1);
  for (const [width, height] of [
    [1366, 768],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height });
    const frames = [];
    for (const p of [0, 0.5, 1, 0]) {
      await page.evaluate(
        (p) => scrollTo({ top: (document.querySelector("#home").offsetHeight - innerHeight) * p, behavior: "instant" }),
        p,
      );
      await expect
        .poll(() => page.locator("#home").evaluate((el) => Math.max(0, scrollY / (el.offsetHeight - innerHeight))))
        .toBeCloseTo(p, 1);
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      frames.push(
        await model.evaluate((el) => {
          const roof = el.querySelector("[data-roof]").getBoundingClientRect();
          const arcade = el.querySelector("[data-pilotis]");
          const base = arcade.getBoundingClientRect();
          const pivot = new DOMPoint(1000, 654).matrixTransform(arcade.getScreenCTM());
          const drawing = el.closest(".drawing").getBoundingClientRect();
          return {
            roof: Math.round(roof.y),
            base: [pivot.x - drawing.left, pivot.y - drawing.top],
            yaw: arcade.getCTM().b,
            left: Math.round(base.left),
            right: Math.round(base.right),
            links: Math.max(
              ...Array.from(document.querySelectorAll("#home a"), (a) => a.getBoundingClientRect().right),
            ),
            header: document.querySelector("header").getBoundingClientRect().bottom,
          };
        }),
      );
    }
    expect(frames[3]).toEqual(frames[0]);
    expect(frames[2].yaw).toBeGreaterThan(frames[0].yaw);
    expect(frames[2].roof).toBeLessThan(frames[1].roof);
    expect(frames[1].roof).toBeLessThan(frames[0].roof);
    for (const pose of frames) {
      expect(Math.abs(pose.base[0] - frames[0].base[0])).toBeLessThanOrEqual(1);
      expect(Math.abs(pose.base[1] - frames[0].base[1])).toBeLessThanOrEqual(1);
      expect(pose.roof).toBeGreaterThan(pose.header);
      expect(pose.left).toBeGreaterThan(pose.links);
      expect(pose.right).toBeLessThan(width);
    }
  }
});

test("the newspaper opens to Acervo USP and turns the page without a map", async ({ page }) => {
  await page.goto("/#work");
  const area = page.locator("#work");
  await expect(area.locator('img[src^="/maps/"]')).toHaveCount(0);
  await expect(area.locator("#acervo-usp")).toBeVisible();
  await area.locator("summary").click();
  const racho = area.locator('[data-stop="racho"]');
  await racho.click();
  await expect(racho).toHaveAttribute("aria-current", "true");
  await expect(area.locator("#racho h3")).toBeFocused();
  await expect(page).toHaveURL(/#racho$/);
});

test("experience and engineering can be traversed by keyboard", async ({ page }) => {
  await page.goto("/");
  const stops = page.locator("[data-station]");
  await stops.first().press("ArrowDown");
  await expect(stops.nth(1)).toBeFocused();
  await stops.nth(1).press("Enter");
  await expect(page).toHaveURL(new RegExp((await stops.nth(1).getAttribute("href")) + "$"));
  const levels = page.locator("[data-level]");
  await levels.first().press("End");
  await expect(levels.last()).toBeFocused();
  await expect(levels.last()).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[data-level-panel]").last()).toBeVisible();
  await expect(page.locator('[data-floor="4"]')).toHaveClass(/active/);
});
test("the Copan is sealed until scrolling, opens in phases and pauses before the next scene", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const home = page.locator("#home"),
    roof = home.locator("[data-roof]");
  const interior = home.locator("[data-interior]").first();
  const cover = home.locator("[data-cladding]").first();
  const progress = async (p) => {
    await home.evaluate((el, p) => scrollTo({ top: (el.offsetHeight - innerHeight) * p, behavior: "instant" }), p);
    await expect
      .poll(() => home.evaluate((el) => Math.max(0, scrollY / (el.offsetHeight - innerHeight))))
      .toBeCloseTo(p, 2);
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    return roof.evaluate((el) => Math.round(el.getBoundingClientRect().top));
  };
  const closed = await progress(0);
  await expect(interior).toBeHidden();
  await expect(cover).toBeVisible();
  await expect(home.locator(".legend")).toBeHidden();
  expect(await progress(0.035)).toBeLessThan(closed);
  expect(await progress(0.12)).toBeLessThan(closed);
  await expect(interior).toBeHidden();
  const opened = await progress(0.7);
  await expect(interior).toBeVisible();
  await expect(cover).toBeHidden();
  expect(await progress(0.84)).toBe(opened);
  expect(await progress(0.98)).toBeLessThan(opened);
  expect(await page.locator("#atlas").evaluate((el) => el.getBoundingClientRect().top >= innerHeight)).toBeTruthy();
  expect(await progress(0)).toBe(closed);
  await expect(interior).toBeHidden();
  await expect(cover).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => home.evaluate((el) => el.offsetHeight <= innerHeight + 1)).toBeTruthy();
  await expect(interior).toBeHidden();
});
test("native wheel movement stays unclaimed over the Copan", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(940, 520);
  const unclaimed = page.evaluate(
    () =>
      new Promise((resolve) => {
        window.addEventListener("wheel", (e) => resolve(!e.defaultPrevented), { once: true });
      }),
  );
  await page.mouse.wheel(0, 210);
  expect(await unclaimed).toBe(true);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(100);
});

test("the fully-open Copan has a viewport of reading room and the sun switches the theme", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const home = page.locator("#home");
  const sun = home.locator("[data-theme-toggle]");
  const headerToggle = page.locator("header [data-theme-toggle]");
  await expect(sun).toHaveAccessibleName("Alternar para tema claro");
  await expect(sun.locator("*")).toHaveCount(0);
  await expect(headerToggle.locator("svg").first()).toBeVisible();
  await sun.click();
  await expect(sun).toHaveAccessibleName("Alternar para tema escuro");
  await expect(headerToggle).toHaveAccessibleName("Alternar para tema escuro");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await headerToggle.focus();
  await page.keyboard.press("Tab");
  await expect(sun).toBeFocused();
  await expect.poll(() => sun.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe("solid");
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  for (const [width, height] of [
    [1366, 768],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    const room = await home.evaluate((el) => {
      const span = el.offsetHeight - innerHeight;
      scrollTo({ top: 1.26 * innerHeight, behavior: "instant" });
      return span - scrollY;
    });
    expect(room).toBeGreaterThan(height * 0.88);
    await expect
      .poll(() => home.locator(".annotations").evaluate((el) => Number(getComputedStyle(el).opacity)))
      .toBe(1);
    const y = await page.evaluate(() => scrollY);
    await page.mouse.move(width * 0.82, height * 0.54);
    await page.mouse.wheel(0, 220);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(y + 120);
    await expect
      .poll(() => home.locator(".stage").evaluate((el) => Math.abs(el.getBoundingClientRect().top)))
      .toBeLessThan(2);
    await expect
      .poll(() => home.locator(".annotations").evaluate((el) => Number(getComputedStyle(el).opacity)))
      .toBe(1);
    await expect(home.locator("[data-interior]").first()).toBeVisible();
    // A longer physical gesture can immediately leave the hero.
    await page.mouse.wheel(0, 850);
    await expect.poll(() => home.locator(".stage").evaluate((el) => el.getBoundingClientRect().top)).toBeLessThan(-100);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(sun).toBeHidden();
  await expect(home.locator("[data-interior]").first()).toBeHidden();
});

test("the scene responds immediately and proportionally to the wheel distance", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const roof = page.locator("#home [data-roof]");
  const top = () => roof.evaluate((el) => el.getBoundingClientRect().top);
  const start = await top();
  await page.mouse.move(1030, 500);
  await page.mouse.wheel(0, 80);
  await expect.poll(top).toBeLessThan(start - 1);
  const gentle = await page.evaluate(() => scrollY);
  const gentlyOpen = await top();
  expect(gentle).toBeGreaterThanOrEqual(55);
  expect(gentle).toBeLessThan(135);
  await page.mouse.wheel(0, 520);
  await expect.poll(top).toBeLessThan(gentlyOpen - 15);
  const stronglyOpen = await top();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(gentle + 400);
  await page.mouse.wheel(0, -520);
  await expect.poll(top).toBeGreaterThan(stronglyOpen + 15);
  await page.mouse.wheel(0, -300);
  await expect.poll(top).toBeCloseTo(start, 0);
  await expect(page.locator("#home [data-interior]").first()).toBeHidden();
});

test("the reading window does not invalidate the Copan SVG while the user keeps scrolling", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const before = await page.evaluate(async () => {
    scrollTo({ top: 1.54 * innerHeight, behavior: "instant" });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const target = document.querySelector("#home");
    const mutations = [];
    const observer = new MutationObserver((records) =>
      mutations.push(...records.map((record) => [record.target.tagName, record.attributeName])),
    );
    observer.observe(target, { attributes: true, subtree: true });
    for (const d of [1.57, 1.61, 1.65, 1.69, 1.72]) {
      scrollTo({ top: d * innerHeight, behavior: "instant" });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    observer.disconnect();
    return mutations;
  });
  expect(before).toEqual([]);
});

test("hero presents software engineering and puts projects first in both languages", async ({ page }) => {
  for (const [path, role, cta, cv, lang] of [
    ["/", "Engenheiro de software", "Explorar projetos", "Ver currículo", "pt"],
    ["/en/", "Software Engineer", "Explore projects", "View résumé", "en"],
  ]) {
    await page.goto(path);
    const home = page.locator("#home");
    await expect(home.getByRole("heading", { level: 1 })).toHaveText(/Enzo\s+Bellussi/);
    await expect(home.locator(".role")).toHaveText(role);
    await expect(home.locator(".call")).not.toContainText(/Angular|TypeScript/i);
    await expect(home.getByRole("link", { name: cta })).toHaveClass(/ui-btn--primary/);
    await expect(home.getByRole("link", { name: cv })).toHaveAttribute("href", "/curriculo-" + lang + ".pdf");
    for (const [width, height, scale] of [
      [1366, 768, 100],
      [1440, 900, 100],
      [1920, 1080, 100],
      [1366, 768, 200],
      [320, 720, 200],
    ]) {
      await page.setViewportSize({ width, height });
      await page.evaluate((scale) => (document.documentElement.style.fontSize = scale + "%"), scale);
      await page.evaluate(() => document.fonts.ready);
      const area = await home.locator("h1").evaluate((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const word = range.getBoundingClientRect();
        const art = el.closest("#home").querySelector("[data-pilotis]").getBoundingClientRect();
        return {
          right: word.right,
          art: art.left,
          layers: getComputedStyle(el).fontSize,
          length: el.textContent.trim().length,
        };
      });
      expect(area.right).toBeLessThan(width - 4);
      if (width >= 1366 && scale === 100) {
        expect(area.right).toBeLessThan(area.art - 5);
        expect(parseFloat(area.layers)).toBeGreaterThan(137);
        await expect(home.getByRole("link", { name: cta })).toBeInViewport();
      }
    }
    await page.setViewportSize({ width: 1440, height: 900 });
  }
});
