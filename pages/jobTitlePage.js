import { BasePage } from './basePage';

export class JobTitlePage extends BasePage {
  constructor(page) {
    super(page);

    // ── Job Titles list screen
    this.addButton   = page.getByRole('button', { name: 'Add' });
    this.table       = page.locator('.oxd-table');
    this.rows        = page.locator('.oxd-table-body').getByRole('row');
    this.confirmDeleteButton = page.getByRole('button', { name: 'Yes, Delete' });

    // ── Add / Edit form
    this.titleInput       = page.locator('.oxd-input-group').filter({ hasText: 'Job Title' }).locator('input');
    this.descriptionInput = page.getByPlaceholder('Type description here');
    this.saveButton       = page.getByRole('button', { name: 'Save' });
    this.fieldErrors      = page.locator('.oxd-input-field-error-message');
  }

  // Returns the table row that contains this job title
  rowFor(title) {
    return this.rows.filter({ hasText: title });
  }

  // Navigation
  async goto() {
    await this.navigateTo('/web/index.php/admin/viewJobTitleList');
    await this.table.waitFor({ state: 'visible', timeout: 30000 });
  }

  // Add
  async clickAdd() {
    await this.addButton.click();
    await this.page.waitForURL(/saveJobTitle/);
  }

  async fillForm(title, description = '') {
    await this.titleInput.fill(title);
    if (description) {
      await this.descriptionInput.fill(description);
    }
  }

  async save() {
    await this.saveButton.click();
  }

  // Whole "add job title" flow; ends back on the list screen
  async createJobTitle(title, description = '') {
    await this.clickAdd();
    await this.fillForm(title, description);
    await this.save();
    await this.page.waitForURL(/viewJobTitleList/);
  }

  // Edit
  async editJobTitle(oldTitle, newTitle) {
    await this.rowFor(oldTitle).locator('button:has(.bi-pencil-fill)').click();
    await this.page.waitForURL(/saveJobTitle/);
    await this.titleInput.fill(newTitle);
    await this.save();
    await this.page.waitForURL(/viewJobTitleList/);
  }

  // Delete
  async deleteJobTitle(title) {
    await this.rowFor(title).locator('button:has(.bi-trash)').click();
    await this.confirmDeleteButton.click();
    await this.confirmDeleteButton.waitFor({ state: 'hidden' });
  }
}