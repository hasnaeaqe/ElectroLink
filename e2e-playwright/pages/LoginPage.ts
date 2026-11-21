import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/admin/login');
  }

  async login(email: string, password: string) {
    await this.page.locator('input[type="email"]').fill(email);
    await this.page.locator('input[type="password"]').fill(password);
    await this.page.locator('input[type="password"]').press('Enter');
  }

  async expectStillOnLogin() {
    await expect(this.page).toHaveURL(/\/admin\/login/);
  }
}