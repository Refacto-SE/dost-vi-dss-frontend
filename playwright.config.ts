import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3000);
const HOST = process.env.HOST ?? "127.0.0.1";
const baseURL = `http://${HOST}:${PORT}`;

export default defineConfig({
  testDir: "./src/e2e",
  // One worker avoids hammering a single `next dev` with many cold navigations at once,
  // which can push each test past the timeout on slower machines.
  fullyParallel: true,
  workers: process.env.CI ? 2 : 1,
  retries: process.env.CI ? 2 : 0,
  reporter: "html",
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    actionTimeout: 25_000,
    navigationTimeout: 90_000,
  },
  expect: { timeout: 20_000 },
  // Cold Next compiles + client navigations can exceed 60s on Windows dev machines.
  timeout: 120_000,
  webServer: {
    // Webpack avoids Turbopack CSS resolve issues on some Windows paths; keeps e2e stable.
    command: "npm run dev -- --webpack",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    stdout: "pipe",
    stderr: "pipe",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
  ],
});
