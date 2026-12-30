import { test, expect } from '../fixtures/baseTest';
import { ADMIN } from '../test-data/users';
import { generateJobTitle } from '../utils/dataGenerator';

test.describe('Admin - Job Titles', () => {
  test.beforeEach(async ({ loginPage, jobTitlePage, page }) => {
    await loginPage.goto();
    await loginPage.login(ADMIN.username, ADMIN.password);
    await expect(page).toHaveURL(/dashboard/);
    await jobTitlePage.goto();
  });

  test('job titles list loads with records', async ({ jobTitlePage }) => {
    await expect(jobTitlePage.table).toBeVisible();
    await expect(jobTitlePage.rows.first()).toBeVisible();
  });

  test('can add a new job title', async ({ jobTitlePage }) => {
    const title = generateJobTitle('AddTest');

    await jobTitlePage.createJobTitle(title, 'Created by automation');

    await expect(jobTitlePage.rowFor(title)).toHaveCount(1);
  });

  test('shows "Required" when the job title is empty', async ({ jobTitlePage }) => {
    await jobTitlePage.clickAdd();
    await jobTitlePage.save();

    await expect(jobTitlePage.fieldErrors).toHaveCount(1);
    await expect(jobTitlePage.fieldErrors).toContainText('Required');
  });

  test('does not allow a duplicate job title', async ({ jobTitlePage }) => {
    const title = generateJobTitle('DupTest');
    await jobTitlePage.createJobTitle(title);

    // Try to add the very same title again
    await jobTitlePage.clickAdd();
    await jobTitlePage.fillForm(title);
    await jobTitlePage.save();

    await expect(jobTitlePage.fieldErrors).toContainText('Already exists');
  });

  test('can edit a job title', async ({ jobTitlePage }) => {
    const oldTitle = generateJobTitle('EditBefore');
    const newTitle = generateJobTitle('EditAfter');
    await jobTitlePage.createJobTitle(oldTitle);

    await jobTitlePage.editJobTitle(oldTitle, newTitle);

    await expect(jobTitlePage.rowFor(newTitle)).toHaveCount(1);
    await expect(jobTitlePage.rowFor(oldTitle)).toHaveCount(0);
  });

  test('can delete a job title', async ({ jobTitlePage }) => {
    const title = generateJobTitle('DeleteMe');
    await jobTitlePage.createJobTitle(title);
    await expect(jobTitlePage.rowFor(title)).toHaveCount(1);

    await jobTitlePage.deleteJobTitle(title);

    await expect(jobTitlePage.rowFor(title)).toHaveCount(0);
  });
});