import { defineConfig, devices } from "@playwright/test";

/**
 * Production-mode regression tests.
 *
 *   npm run build && npm run test:e2e
 *
 * Starts `next start` on port 3300 (or uses BASE_URL if set, e.g. a Vercel preview URL).
 * Browsers: `npx playwright install chromium`, or set PW_CHROME=/usr/bin/google-chrome
 * to use an installed Chrome.
 */
const baseURL = process.env.BASE_URL || "http://localhost:3300";
const executablePath = process.env.PW_CHROME || undefined;

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  reporter: [["list"], ["html", { open: "never", outputFolder: "tests/report" }]],
  use: { baseURL, launchOptions: { executablePath }, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 }, launchOptions: { executablePath } } },
    { name: "mobile", use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 }, launchOptions: { executablePath } } },
  ],
  webServer: process.env.BASE_URL ? undefined : { command: "PORT=3300 npm run start", url: baseURL, reuseExistingServer: true, timeout: 60_000 },
});
