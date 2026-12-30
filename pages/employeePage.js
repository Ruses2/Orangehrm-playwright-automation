import { BasePage } from './basePage';

export class EmployeePage extends BasePage {
  constructor(page) {
    super(page);

    // ── Employee list screen
    this.addEmployeeButton    = page.getByRole('button', { name: 'Add' });
    this.searchNameInput      = page.locator('input[placeholder="Type for hints..."]').first();
    this.searchButton         = page.getByRole('button', { name: 'Search' });
    this.resetButton          = page.getByRole('button', { name: 'Reset' });
    this.employeeTable        = page.locator('.oxd-table');
    this.rows                 = page.locator('.oxd-table-body').getByRole('row');
    this.noRecordsFound       = page.locator('span.oxd-text:has-text("No Records Found")');
    this.recordCount          = page.getByText(/\(\d+\) Records? Found/);
    this.deleteSelectedButton = page.getByRole('button', { name: 'Delete Selected' });
    this.confirmDeleteButton  = page.getByRole('button', { name: 'Yes, Delete' });

    // ── Add employee screen
    this.firstNameInput  = page.locator('input[name="firstName"]');
    this.lastNameInput   = page.locator('input[name="lastName"]');
    this.employeeIdInput = page.locator('.oxd-form-row input.oxd-input').last();
    this.saveButton      = page.getByRole('button', { name: 'Save' });
  }

  // ── Navigation
  async goto() {
    await this.navigateTo('/web/index.php/pim/viewEmployeeList');
    await this.employeeTable.waitFor({ state: 'visible', timeout: 30000 });
  }

  // ── Add employee
  async clickAddEmployee() {
    await this.addEmployeeButton.click();
    await this.page.waitForURL(/addEmployee/);
  }

  async fillEmployeeDetails(firstName, lastName, employeeId) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.employeeIdInput.fill(employeeId);   // fill() clears the old value first
  }

  async saveEmployee() {
    await this.saveButton.click();
    await this.page.waitForURL(/viewPersonalDetails/, { timeout: 30000 });
  }

  // Whole "add employee" flow in one call
  async createEmployee({ firstName, lastName, employeeId }) {
    await this.clickAddEmployee();
    await this.fillEmployeeDetails(firstName, lastName, employeeId);
    await this.saveEmployee();
  }

  // ── Search
  async searchByName(name) {
    await this.searchNameInput.fill(name);
    await this.searchButton.click();
  }

  async resetSearch() {
    await this.resetButton.click();
  }

  // ── Edit
  async clickEditOnFirstResult() {
    await this.rows.first().getByRole('button').nth(0).click();
    await this.page.waitForURL(/viewPersonalDetails|editEmployee/);
  }

  // ── Delete
  async selectFirstEmployee() {
    const firstRow = this.rows.first();
    await firstRow.waitFor({ state: 'visible' });
    await firstRow.locator('.oxd-checkbox-wrapper').click();
  }

  async deleteSelectedEmployee() {
    await this.deleteSelectedButton.click();
    await this.confirmDeleteButton.click();
    await this.confirmDeleteButton.waitFor({ state: 'hidden' });
  }
}
