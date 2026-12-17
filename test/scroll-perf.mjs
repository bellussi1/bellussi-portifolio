import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const port = 4532;
const server = spawn("npx.cmd", ["astro", "preview", "--host", "127.0.0.1", "--port", String(port)], {
  cwd: new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"),
  stdio: "ignore",
  shell: true,
});
for (let i = 0; i < 80; i++) {
  try {
    if ((await fetch(`http://127.0.0.1:${port}/`)).ok) break;
  } catch {
    await sleep(250);
  }
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
const cdp = await page.context().newCDPSession(page);
await cdp.send("Performance.enable");
await page.goto(`http://127.0.0.1:${port}/`);
await page.evaluate(() => document.fonts.ready);
await sleep(500);
const frames = 360;
const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);

async function measure() {
  const before = Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map((m) => [m.name, m.value]));
  const events = [];
  cdp.on("Tracing.dataCollected", (e) => events.push(...e.value));
  const complete = new Promise((resolve) => cdp.once("Tracing.tracingComplete", resolve));
  await cdp.send("Tracing.start", { categories: "devtools.timeline,disabled-by-default-devtools.timeline.stack" });
  await page.evaluate(
    async ({ max, frames }) => {
      for (let i = 0; i <= frames; i++) {
        scrollTo({ top: (max * i) / frames, behavior: "instant" });
        await new Promise((resolve) => requestAnimationFrame(resolve));
      }
      scrollTo({ top: 0, behavior: "instant" });
      await new Promise((resolve) => requestAnimationFrame(resolve));
    },
    { max, frames },
  );
  await cdp.send("Tracing.end");
  await complete;
  const after = Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map((m) => [m.name, m.value]));
  const delta = (key) => (after[key] ?? 0) - (before[key] ?? 0);
  const layouts = events.filter((e) => e.name === "Layout");
  const forced = layouts.filter((e) =>
    (e.args?.beginData?.stackTrace ?? []).some((f) => f.url && f.functionName !== "eval"),
  );
  return {
    scriptMsPerFrame: +((delta("ScriptDuration") * 1000) / frames).toFixed(4),
    taskMsPerFrame: +((delta("TaskDuration") * 1000) / frames).toFixed(4),
    layoutCount: delta("LayoutCount"),
    layoutMsPerFrame: +((delta("LayoutDuration") * 1000) / frames).toFixed(4),
    recalcStyleCount: delta("RecalcStyleCount"),
    recalcStyleMsPerFrame: +((delta("RecalcStyleDuration") * 1000) / frames).toFixed(4),
    tracedLayouts: layouts.length,
    forcedReflows: forced.length,
  };
}

const runs = [];
for (let i = 0; i < 3; i++) runs.push(await measure());
const median = (key) => runs.map((run) => run[key]).sort((a, b) => a - b)[1];
const summary = Object.fromEntries(Object.keys(runs[0]).map((key) => [key, median(key)]));
console.log(JSON.stringify({ frames, runs, median: summary }, null, 2));
await browser.close();
server.kill();
