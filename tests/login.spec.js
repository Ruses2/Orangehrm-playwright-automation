import { test, expect } from '../fixtures/baseTest';
import { ADMIN, INVALID_USER, WRONG_PASSWORD } from '../test-data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('admin can login with valid credentials', async ({ loginPage, page }) => {
    await loginPage.login(ADMIN.username, ADMIN.password);

    await expect(page).toHaveURL(/dashboard/);
  });

  test('shows error for wrong username and password', async ({ loginPage }) => {
    await loginPage.login(INVALID_USER.username, INVALID_USER.password);

    await expect(loginPage.errorMessage).toContainText('Invalid credentials');
  });

  test('shows error for correct username but wrong password', async ({ loginPage }) => {
    await loginPage.login(WRONG_PASSWORD.username, WRONG_PASSWORD.password);

    await expect(loginPage.errorMessage).toContainText('Invalid credentials');
  });

  test('shows "Required" under both fields when left empty', async ({ loginPage }) => {
    await loginPage.login('', '');

    await expect(loginPage.fieldErrors).toHaveCount(2);
  });

  test('shows "Required" under password when only username is filled', async ({ loginPage }) => {
    await loginPage.login(ADMIN.username, '');

    await expect(loginPage.fieldErrors).toHaveCount(1);
  });

  test('forgot password link is visible', async ({ loginPage }) => {
    await expect(loginPage.forgotPassword).toBeVisible();
  });
});
