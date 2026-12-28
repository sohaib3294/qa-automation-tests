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

  test('email with uppercase and stray spaces still logs in', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    // Users paste emails with capitals and spaces; the app normalizes them.
    await loginPage.login('  TEACHER@Test.com  ', 'correct-password');
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('#welcome')).toContainText('teacher@test.com');
  });

  test('whitespace-only password is treated as empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('teacher@test.com', '   ');
    await expect(loginPage.errorMessage).toContainText('required');
  });

  test('show password toggle reveals and hides the password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.passwordInput.fill('correct-password');
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

    await loginPage.togglePasswordButton.click();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
    await expect(loginPage.togglePasswordButton).toHaveAttribute('aria-pressed', 'true');
    await expect(loginPage.togglePasswordButton).toContainText('Hide password');

    await loginPage.togglePasswordButton.click();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await expect(loginPage.togglePasswordButton).toHaveAttribute('aria-pressed', 'false');
  });

  test('error clears when the user starts correcting the input', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('teacher@test.com', 'wrong-password');
    await expect(loginPage.errorMessage).toBeVisible();

    await loginPage.passwordInput.fill('correct-password');
    await expect(loginPage.errorMessage).toBeHidden();
  });
});
