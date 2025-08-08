
import { test, expect } from '@playwright/test';

test('Login and check product page', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/.*inventory/);
  await expect(page.locator('.inventory_item')).toHaveCountGreaterThan(0);
});
