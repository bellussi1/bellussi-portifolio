import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./test",
  testMatch: "e2e*.spec.mjs",
  snapshotPathTemplate: ".visual-baseline/{platform}/{projectName}/{arg}{ext}",
  workers: 3,
  timeout: 60000,
  use: {
    baseURL: "http://127.0.0.1:4417",
    reducedMotion: "reduce",
    colorScheme: "dark",
    trace: "retain-on-failure",
  },
  projects: ["chromium", "firefox", "webkit"].map((browserName) => ({
    name: browserName,
    use: { browserName },
  })),
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4417",
    url: "http://127.0.0.1:4417",
  },
});
