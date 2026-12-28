// Page Object for the dashboard student search.
class StudentsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Dashboard' });
    this.welcomeMessage = page.locator('#welcome');
    this.searchInput = page.locator('#search');
    this.resultCount = page.locator('#result-count');
    this.studentRows = page.locator('.student-row');
    this.emptyMessage = page.locator('.empty');
    this.logoutButton = page.locator('#logout');
  }

  async search(query) {
    await this.searchInput.fill(query);
  }

  async logout() {
    await this.logoutButton.click();
  }
}

module.exports = { StudentsPage };
