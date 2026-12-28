const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');
const { StudentsPage } = require('./pages/StudentsPage');

// Session behaviour: login should survive a reload, logout should end it.
test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('teacher@test.com', 'correct-password');
  await expect(page).toHaveURL(/dashboard/);
});

test('login session survives a page reload', async ({ page }) => {
  const studentsPage = new StudentsPage(page);
  await page.reload();
  await expect(studentsPage.heading).toBeVisible();
  await expect(studentsPage.welcomeMessage).toContainText('teacher@test.com');
  await expect(studentsPage.studentRows).toHaveCount(4);
});

test('logout returns to the login screen and clears the password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const studentsPage = new StudentsPage(page);
  await studentsPage.logout();
  await expect(loginPage.heading).toBeVisible();
  await expect(loginPage.passwordInput).toHaveValue('');
  await expect(studentsPage.heading).toBeHidden();
});

test('after logout a reload stays on the login screen', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const studentsPage = new StudentsPage(page);
  await studentsPage.logout();
  await page.reload();
  await expect(loginPage.heading).toBeVisible();
  await expect(studentsPage.heading).toBeHidden();
});
