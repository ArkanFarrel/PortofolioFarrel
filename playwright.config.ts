import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  retries: 0,
  timeout: 30_000,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3107",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "desktop-chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "mobile-chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: "node node_modules/next/dist/bin/next start -p 3107",
    url: "http://127.0.0.1:3107/en",
    reuseExistingServer: false,
    timeout: 60_000,
    env: {
      ...process.env,
      CONTACT_ALLOW_FALLBACK: "true",
      NEXT_PUBLIC_SITE_URL: "http://127.0.0.1:3107",
    },
  },
});
