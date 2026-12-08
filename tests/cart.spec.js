// tests/cart.spec.js
const { test, expect } = require('@playwright/test');
test.setTimeout(30000);

test.describe('Sauce Demo E-Commerce Cart Flow', () => {
  test('shows products list when already authenticated', async ({ page }) => {
    await page.goto('/inventory.html');

    await expect(page).toHaveURL(/\/inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');
    await expect(page.locator('.inventory_item').first()).toBeVisible();
  });

  test('adds an item to the cart and updates cart badge', async ({ page }) => {
    await page.goto('/inventory.html');

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/\/cart\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
  });

  test('removes an item from the cart', async ({ page }) => {
    await page.goto('/inventory.html');

    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });
});
