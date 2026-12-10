import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [["list"]],
  outputDir: "test-results",
  webServer: {
    command: "node scripts/serve.mjs out",
    url: "http://127.0.0.1:4173/",
    reuseExistingServer: !process.env.CI,
    env: { PORT: "4173" },
  },
  use: {
    baseURL: "http://127.0.0.1:4173",
    launchOptions: { args: ["--no-sandbox", "--disable-dev-shm-usage"] },
  },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
      },
    },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
