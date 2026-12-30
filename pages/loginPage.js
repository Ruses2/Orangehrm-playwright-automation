import { BasePage } from './basePage';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.usernameInput  = page.locator('input[name="username"]');
    this.passwordInput  = page.locator('input[name="password"]');
    this.loginButton    = page.locator('button[type="submit"]');
    this.errorMessage   = page.locator('.oxd-alert-content-text');          // "Invalid credentials"
    this.fieldErrors    = page.locator('.oxd-input-field-error-message');   // "Required" under fields
    this.forgotPassword = page.locator('p:has-text("Forgot your password")');
  }

  async goto() {
    await this.navigateTo('/web/index.php/auth/login');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
