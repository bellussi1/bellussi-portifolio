import { defineConfig } from "@playwright/test";
import { tmpdir } from "node:os";
import { join } from "node:path";

const baseURL = "http://127.0.0.1:4528";

export default defineConfig({
  testDir: ".",
  outputDir: join(tmpdir(), "bellussi-sp-tests", String(process.pid)),
  timeout: 60000,
  workers: 3,
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4528",
    cwd: "../..",
    url: baseURL,
  },
  use: { baseURL, colorScheme: "dark", reducedMotion: "reduce", trace: "retain-on-failure" },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "firefox", use: { browserName: "firefox" }, testIgnore: "axe.spec.mjs" },
    { name: "webkit", use: { browserName: "webkit" }, testIgnore: "axe.spec.mjs" },
  ],
});
