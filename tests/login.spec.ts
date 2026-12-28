import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';

test('valid login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('Admin', 'admin123');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});