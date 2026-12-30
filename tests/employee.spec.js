import { test, expect } from '../fixtures/baseTest';
import { ADMIN } from '../test-data/users';
import { NONEXISTENT_EMPLOYEE } from '../test-data/employees';
import { generateEmployee } from '../utils/dataGenerator';

test.describe('Employee Module (PIM)', () => {
  test.beforeEach(async ({ loginPage, employeePage, page }) => {
    await loginPage.goto();
    await loginPage.login(ADMIN.username, ADMIN.password);
    await expect(page).toHaveURL(/dashboard/);
    await employeePage.goto();
  });

  test('employee list loads with records', async ({ employeePage }) => {
    await expect(employeePage.employeeTable).toBeVisible();
    await expect(employeePage.rows.first()).toBeVisible();
  });

  test('record count is visible on the employee list', async ({ employeePage }) => {
    await expect(employeePage.recordCount).toBeVisible();
  });

  test('can add a new employee', async ({ employeePage }) => {
    const employee = generateEmployee('AddTest');

    await employeePage.createEmployee(employee);

    // After saving, the Personal Details page shows the saved first name
    await expect(employeePage.firstNameInput).toHaveValue(employee.firstName);
  });

  test('search by name returns the matching employee', async ({ employeePage }) => {
    const employee = generateEmployee('SearchTest');
    await employeePage.createEmployee(employee);
    await employeePage.goto();

    await employeePage.searchByName(`${employee.firstName} ${employee.lastName}`);

    await expect(employeePage.rows).toHaveCount(1);
    await expect(employeePage.rows.first()).toContainText(employee.lastName);
  });

  test('search with an unknown name shows "No Records Found"', async ({ employeePage }) => {
    await employeePage.searchByName(NONEXISTENT_EMPLOYEE.name);

    await expect(employeePage.noRecordsFound).toBeVisible();
  });

  test('reset clears the search and shows employees again', async ({ employeePage }) => {
    await employeePage.searchByName(NONEXISTENT_EMPLOYEE.name);
    await expect(employeePage.noRecordsFound).toBeVisible();

    await employeePage.resetSearch();

    await expect(employeePage.rows.first()).toBeVisible();
  });

  test('can open the edit screen for an employee', async ({ employeePage, page }) => {
    const employee = generateEmployee('EditTest');
    await employeePage.createEmployee(employee);
    await employeePage.goto();

    await employeePage.searchByName(`${employee.firstName} ${employee.lastName}`);
    await expect(employeePage.rows).toHaveCount(1);
    await employeePage.clickEditOnFirstResult();

    await expect(page).toHaveURL(/viewPersonalDetails|editEmployee/);
  });

  test('can delete an employee', async ({ employeePage }) => {
    const employee = generateEmployee('DeleteMe');
    const fullName = `${employee.firstName} ${employee.lastName}`;
    await employeePage.createEmployee(employee);
    await employeePage.goto();

    await employeePage.searchByName(fullName);
    await expect(employeePage.rows).toHaveCount(1);

    await employeePage.selectFirstEmployee();
    await employeePage.deleteSelectedEmployee();

    // Search again: the employee should be gone
    await employeePage.searchByName(fullName);
    await expect(employeePage.noRecordsFound).toBeVisible();
  });
});
