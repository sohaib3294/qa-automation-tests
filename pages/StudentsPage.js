// Page Object for the dashboard student search.
class StudentsPage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('#search');
    this.studentRows = page.locator('.student-row');
    this.emptyMessage = page.locator('.empty');
  }

  async search(query) {
    await this.searchInput.fill(query);
  }
}

module.exports = { StudentsPage };
