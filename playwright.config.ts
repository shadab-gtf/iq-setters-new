import { defineConfig, devices } from "@playwright/test";

const port = 3200;
const webhookPort = 3299;
const ci = !!process.env.CI;

/**
 * End-to-end tests against the production build (`npm run build` first). A stub webhook stands in for the CRM
 * inbox, so form submissions go all the way through without reaching a real service.
 */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 2 : 0,
  workers: ci ? 2 : undefined,
  reporter: ci ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "retain-on-failure",
    // Locally, use the installed Chrome instead of downloading a browser; CI installs Playwright's Chromium.
    channel: ci ? undefined : "chrome",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 }, channel: ci ? undefined : "chrome" } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, channel: ci ? undefined : "chrome" } },
  ],
  webServer: [
    {
      command: `node tests/e2e/webhook-stub.mjs ${webhookPort}`,
      port: webhookPort,
      reuseExistingServer: !ci,
    },
    {
      command: `npx next start -p ${port}`,
      port,
      reuseExistingServer: !ci,
      timeout: 120_000,
      env: { CONTACT_WEBHOOK_URL: `http://127.0.0.1:${webhookPort}/` },
    },
  ],
});
