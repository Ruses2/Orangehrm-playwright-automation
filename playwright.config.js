import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load values from the .env file into process.env
dotenv.config();

export default defineConfig({
  testDir: './tests',

  fullyParallel: false,
  workers: 1,                              // demo site is shared and slow, keep it simple
  forbidOnly: !!process.env.CI,            // fail CI if someone leaves test.only in
  retries: process.env.CI ? 1 : 0,
  timeout: 90_000,                         // max time for one test
  expect: { timeout: 10_000 },             // max time for one expect()

  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',
    headless: true,                        // use "npm run test:headed" to watch
    actionTimeout: 20_000,
    navigationTimeout: 60_000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
