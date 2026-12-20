const { test, expect } = require('@playwright/test');
test.describe('Login Page', () => {
  test('valid login redirects to dashboard', async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.fill('#email', 'teacher@test.com');
    await page.fill('#password', 'correct-password');
    await page.click('button[type=submit]');
    await expect(page).toHaveURL(/dashboard/);
  });
  test('invalid password shows error', async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.fill('#email', 'teacher@test.com');
    await page.fill('#password', 'wrong-password');
    await page.click('button[type=submit]');
    await expect(page.locator('.error')).toContainText('Invalid');
  });
  test('empty fields show validation', async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.click('button[type=submit]');
    await expect(page.locator('.error')).toBeVisible();
  });
});
