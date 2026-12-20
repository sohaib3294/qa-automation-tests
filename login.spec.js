const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');

test.describe('Login Page', () => {
  test('valid login redirects to dashboard', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('teacher@test.com', 'correct-password');
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('#welcome')).toContainText('teacher@test.com');
  });

  test('invalid password shows error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('teacher@test.com', 'wrong-password');
    await expect(loginPage.errorMessage).toContainText('Invalid');
  });

  test('empty fields show validation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.submitButton.click();
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('required');
  });

  test('invalid email format is rejected', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('not-an-email', 'correct-password');
    await expect(loginPage.errorMessage).toContainText('Invalid');
  });
});
