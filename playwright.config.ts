import { defineConfig, devices } from '@playwright/test'

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import 'dotenv/config'

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests/e2e',
  // Creates the test accounts before the run and removes all test data after it.
  globalSetup: './tests/e2e/global-setup.ts',
  globalTeardown: './tests/e2e/global-teardown.ts',
  // The dev server compiles each page on its first visit, which can take several seconds.
  expect: { timeout: 15_000 },
  timeout: 60_000,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  // Locally, one retry absorbs the dev server's full-page reloads while it compiles a page for the
  // first time. A test that only passes on retry is still reported as "flaky".
  retries: process.env.CI ? 2 : 1,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: process.env.CI ? 'html' : 'list',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: process.env.E2E_BASE_URL || 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], channel: 'chromium' },
    },
  ],
  // Testing another copy of the site (E2E_BASE_URL) needs no local server.
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        // Uses the dev server if it is already running; otherwise starts one.
        command: 'npm run dev',
        reuseExistingServer: true,
        url: 'http://localhost:3000',
        timeout: 300_000,
      },
})
