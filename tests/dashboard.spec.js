import { test, expect } from '../fixtures/baseTest';
import { ADMIN } from '../test-data/users';

test.describe('Dashboard', () => {
  // The dashboard needs a logged-in user, so log in before every test
  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(ADMIN.username, ADMIN.password);
    await expect(page).toHaveURL(/dashboard/);
  });

  test('dashboard loads with the correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/OrangeHRM/);
  });

  test('dashboard widgets are visible', async ({ dashboardPage }) => {
    await expect(dashboardPage.timeAtWorkWidget).toBeVisible();
    await expect(dashboardPage.myActionsWidget).toBeVisible();
    await expect(dashboardPage.quickLaunchWidget).toBeVisible();
  });

  test('main menu items are visible in the sidebar', async ({ dashboardPage }) => {
    await expect(dashboardPage.adminMenu).toBeVisible();
    await expect(dashboardPage.pimMenu).toBeVisible();
    await expect(dashboardPage.leaveMenu).toBeVisible();
    await expect(dashboardPage.timeMenu).toBeVisible();
    await expect(dashboardPage.recruitmentMenu).toBeVisible();
    await expect(dashboardPage.myInfoMenu).toBeVisible();
  });

  test('clicking PIM opens the employee list', async ({ dashboardPage, page }) => {
    await dashboardPage.goToPIM();

    await expect(page).toHaveURL(/viewEmployeeList/);
  });

  test('clicking Leave opens the leave module', async ({ dashboardPage, page }) => {
    await dashboardPage.goToLeave();

    await expect(page).toHaveURL(/leave/);
  });

  test('clicking Recruitment opens the recruitment module', async ({ dashboardPage, page }) => {
    await dashboardPage.goToRecruitment();

    await expect(page).toHaveURL(/recruitment/);
  });

  test('sidebar search filters the menu', async ({ dashboardPage }) => {
    await dashboardPage.searchSidebar('leave');

    await expect(dashboardPage.leaveMenu).toBeVisible();
    await expect(dashboardPage.adminMenu).toBeHidden();
  });

  test('logged-in user name is shown in the top bar', async ({ dashboardPage }) => {
    await expect(dashboardPage.userName).not.toBeEmpty();
  });

  test('user can log out', async ({ dashboardPage, page }) => {
    await dashboardPage.logout();

    await expect(page).toHaveURL(/login/);
  });
});
