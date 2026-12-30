import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';

test('valid login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('Admin', 'admin123');
  await expect(page).toHaveURL(/dashboard/, { timeout: 15000 });
await expect(page.getByText('Dashboard', { exact: true }).first()).toBeVisible({ timeout: 15000 });
});
test('invalid login',async ({page})=>{
  const loginPage= new LoginPage(page);
  await loginPage.open();
  await loginPage.login('Admin','1234455');
  await expect(page.getByText('Invalid credentials',)).toBeVisible();


})