// tests/products.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Sauce Demo Products Selection and Cart Updates', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html');
    await expect(page).toHaveURL(/\/inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');

    // Reset app state before each test so the cart always starts empty
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('[data-test="reset-sidebar-link"]').click();
    await page.locator('#react-burger-cross-btn').click();
  });

  test('adds multiple products and verifies total count in cart', async ({ page }) => {
    const productsToAdd = [
      {
        addButton: '[data-test="add-to-cart-sauce-labs-backpack"]',
        removeButton: '[data-test="remove-sauce-labs-backpack"]',
        name: 'Sauce Labs Backpack',
      },
      {
        addButton: '[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]',
        removeButton: '[data-test="remove-sauce-labs-bolt-t-shirt"]',
        name: 'Sauce Labs Bolt T-Shirt',
      },
      {
        addButton: '[data-test="add-to-cart-sauce-labs-onesie"]',
        removeButton: '[data-test="remove-sauce-labs-onesie"]',
        name: 'Sauce Labs Onesie',
      },
    ];

    for (const item of productsToAdd) {
      await page.locator(item.addButton).click();
      await expect(page.locator(item.removeButton)).toBeVisible();
    }

    await expect(page.locator('.shopping_cart_badge')).toHaveText(String(productsToAdd.length));

    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/\/cart\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(productsToAdd.length);

    for (const item of productsToAdd) {
      await expect(page.locator('.cart_item .inventory_item_name', { hasText: item.name })).toBeVisible();
    }
  });

  test('sorts products by price low to high and adds cheapest item', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    const prices = await page.locator('.inventory_item_price').allTextContents();
    const numericPrices = prices.map((priceText) => Number(priceText.replace('$', '')));
    const sortedPrices = [...numericPrices].sort((a, b) => a - b);

    expect(numericPrices).toEqual(sortedPrices);

    const cheapestItem = page.locator('.inventory_item').first();
    const cheapestName = await cheapestItem.locator('.inventory_item_name').innerText();
    await cheapestItem.locator('[data-test^="add-to-cart-"]').click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/\/cart\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.cart_item .inventory_item_name')).toHaveText(cheapestName);
  });
});