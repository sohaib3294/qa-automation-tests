// Page Object for the login screen.
// Tests talk to this class instead of raw selectors, so a UI change
// only needs fixing in one place.
class LoginPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Student Portal Login' });
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.togglePasswordButton = page.locator('#toggle-password');
    this.submitButton = page.locator('button[type=submit]');
    this.errorMessage = page.locator('.error');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}

module.exports = { LoginPage };
