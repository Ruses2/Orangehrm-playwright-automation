// Parent class: things every page object needs.
export class BasePage {
  constructor(page) {
    this.page = page;
  }

  // Relative paths work because baseURL is set in playwright.config.js
  async navigateTo(path) {
    await this.page.goto(path);
  }
}
