import { BasePage } from './basePage';

export class DashboardPage extends BasePage {
  constructor(page) {
    super(page);

    // Top bar
    this.userName         = page.locator('.oxd-userdropdown-name');
    this.userDropdownMenu = page.locator('.oxd-userdropdown-tab');
    this.logoutOption     = page.locator('a:has-text("Logout")');

    // Left sidebar
    this.adminMenu       = page.locator('a:has-text("Admin")');
    this.pimMenu         = page.locator('a:has-text("PIM")');
    this.leaveMenu       = page.locator('a:has-text("Leave")');
    this.timeMenu        = page.locator('a:has-text("Time")');
    this.recruitmentMenu = page.locator('a:has-text("Recruitment")');
    this.myInfoMenu      = page.locator('a:has-text("My Info")');
    this.sidebarSearch   = page.locator('.oxd-main-menu-search input');

    // Dashboard widgets
    this.timeAtWorkWidget  = page.locator('.oxd-sheet').filter({ hasText: 'Time at Work' });
    this.myActionsWidget   = page.locator('.oxd-sheet').filter({ hasText: 'My Actions' });
    this.quickLaunchWidget = page.locator('.oxd-sheet').filter({ hasText: 'Quick Launch' });
  }

  async logout() {
    await this.userDropdownMenu.click();
    await this.logoutOption.click();
  }

  async goToPIM()         { await this.pimMenu.click(); }
  async goToLeave()       { await this.leaveMenu.click(); }
  async goToRecruitment() { await this.recruitmentMenu.click(); }

  async searchSidebar(keyword) {
    await this.sidebarSearch.fill(keyword);
  }
}
