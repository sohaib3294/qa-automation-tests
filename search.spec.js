const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');
const { StudentsPage } = require('./pages/StudentsPage');

// Search lives behind login, so log in before every test in this file.
test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('teacher@test.com', 'correct-password');
  await expect(page).toHaveURL(/dashboard/);
});

test('search filters results', async ({ page }) => {
  const studentsPage = new StudentsPage(page);
  await studentsPage.search('Ali');
  await expect(studentsPage.studentRows).toHaveCount(1);
  await expect(studentsPage.studentRows.first()).toContainText('Ali Raza');
});

test('search is case-insensitive', async ({ page }) => {
  const studentsPage = new StudentsPage(page);
  await studentsPage.search('sara');
  await expect(studentsPage.studentRows).toHaveCount(1);
});

test('clearing search restores the full list', async ({ page }) => {
  const studentsPage = new StudentsPage(page);
  await studentsPage.search('Ali');
  await expect(studentsPage.studentRows).toHaveCount(1);
  await studentsPage.search('');
  await expect(studentsPage.studentRows).toHaveCount(4);
});

test('search with no match shows empty message', async ({ page }) => {
  const studentsPage = new StudentsPage(page);
  await studentsPage.search('zzzz');
  await expect(studentsPage.studentRows).toHaveCount(0);
  await expect(studentsPage.emptyMessage).toContainText('No students found');
});

test('partial search matching multiple students shows the result count', async ({ page }) => {
  const studentsPage = new StudentsPage(page);
  // "ra" appears in both "Ali Raza" and "Sara Khan".
  await studentsPage.search('ra');
  await expect(studentsPage.studentRows).toHaveCount(2);
  await expect(studentsPage.resultCount).toHaveText('2 students');
});

test('search ignores extra spaces inside and around the query', async ({ page }) => {
  const studentsPage = new StudentsPage(page);
  await studentsPage.search('  ali    raza  ');
  await expect(studentsPage.studentRows).toHaveCount(1);
  await expect(studentsPage.studentRows.first()).toContainText('Ali Raza');
  await expect(studentsPage.resultCount).toHaveText('1 student');
});
