const { test, expect } = require('@playwright/test');
test('search filters results', async ({ page }) => {
  await page.goto('https://example.com/students');
  await page.fill('#search', 'Ali');
  await expect(page.locator('.student-row')).toHaveCount(1);
});
test('search with no match shows empty message', async ({ page }) => {
  await page.goto('https://example.com/students');
  await page.fill('#search', 'zzzz');
  await expect(page.locator('.empty')).toContainText('No students found');
});
