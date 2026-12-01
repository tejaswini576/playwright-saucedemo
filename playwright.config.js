// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');
const { config } = require('./utils/envConfig');

module.exports = defineConfig({
  testDir: './tests',
  use: {
    baseURL: config.baseUrl || 'https://www.saucedemo.com',
    storageState: 'playwright/.auth/user.json',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.js/,
      use: { storageState: { cookies: [], origins: [] } },
    },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],
});