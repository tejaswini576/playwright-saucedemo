// tests/auth.setup.js
const fs = require('fs');
const path = require('path');
const { test: setup, expect } = require('@playwright/test');
const { config } = require('../utils/envConfig');
const { LoginPage } = require('../pages/LoginPage');

const authFile = path.resolve(process.cwd(), 'playwright/.auth/user.json');

setup('authenticate and save storageState', async ({ page }) => {
  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(config.username, config.password);

  await expect(page).toHaveURL(/\/inventory\.html/);
  await expect(page.locator('.inventory_list')).toBeVisible();
  await page.context().storageState({ path: authFile });
});