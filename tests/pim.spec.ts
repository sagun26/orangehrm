import {test,expect} from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
test('PIM navigation', async({page})=>{
    const loginPage=new LoginPage(page);
     await loginPage.open();
  await loginPage.login('Admin', 'admin123');
  await expect(page).toHaveURL(/dashboard/, { timeout: 15000 });
   await page.getByRole('link', { name: 'PIM' }).click();
   await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();


})