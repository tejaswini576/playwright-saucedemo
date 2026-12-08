// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');
const { config } = require('./utils/envConfig');

module.exports = defineConfig({
  testDir: '.',
  timeout: 30000,
  expect: { timeout: 5000 },
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: config.baseUrl || 'https://www.saucedemo.com',
    actionTimeout: 10000,
    navigationTimeout: 30000,
    trace: 'on',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.js/,
      use: {
        storageState: { cookies: [], origins: [] },
      },
    },
    {
      name: 'chromium',
      testDir: './tests',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'api',
      testDir: './APItesting',
      testMatch: /.*\.spec\.js/,
    },
  ],
});