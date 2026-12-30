import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { DashboardPage } from '../pages/dashboardPage';
import { EmployeePage } from '../pages/employeePage';
import { JobTitlePage } from '../pages/jobTitlePage';

// Extends Playwright's "test" so every test can simply ask for
// { loginPage, dashboardPage, employeePage } instead of writing
// `new LoginPage(page)` over and over.
export const test = base.extend({
  loginPage:     async ({ page }, use) => { await use(new LoginPage(page)); },
  dashboardPage: async ({ page }, use) => { await use(new DashboardPage(page)); },
  employeePage:  async ({ page }, use) => { await use(new EmployeePage(page)); },
  jobTitlePage:  async ({ page }, use) => { await use(new JobTitlePage(page)); }, 

});

export { expect };
