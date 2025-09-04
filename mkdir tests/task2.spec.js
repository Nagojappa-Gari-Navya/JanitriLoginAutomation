// Import Playwright test and expect
const { test, expect } = require('@playwright/test');

// Define a test
test('sample test - open example site', async ({ page }) => {
  // Open a website
  await page.goto('https://playwright.dev/');

  // Assertion: Check the page title
  await expect(page).toHaveTitle(/Playwright/);

  // Click "Get started" link
  await page.click('text=Get started');

  // Assertion: Verify URL contains docs
  await expect(page).toHaveURL(/.*docs/);
});