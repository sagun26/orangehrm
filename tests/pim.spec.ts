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
test('add employee',async({page})=>{
    test.setTimeout(60000);
    const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('Admin', 'admin123');
  await expect(page).toHaveURL(/dashboard/, { timeout: 15000 });
  await page.getByRole('link', { name: 'PIM' }).click();
   await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();
   await page.getByRole('listitem').filter({ hasText: 'Add Employee' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill('gita');
     await page.getByRole('textbox', { name: 'Last Name' }).fill('sharma');
   await page.getByRole('button', { name: 'Save' }).click();
 await expect(page.getByText('Successfully Saved')).toBeVisible({ timeout: 15000 });
await expect(page.getByRole('heading', { name: 'gita sharma' })).toBeVisible({ timeout: 150000 });

})