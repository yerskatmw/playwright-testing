import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given('User has navigated to {string}', async ({ page }, url: string) => {
    await page.goto(url);
});

When('User Searches for {string} to {string}', async ({ page }, fromCity: string, toCity: string) => {
    await page.locator('select[name="fromPort"]').selectOption(fromCity);
    await page.locator('select[name="toPort"]').selectOption(toCity);
    await page.getByRole('button', { name: 'Find Flights' }).click();
});

Then('Result page should show 5 flights', async ({ page }) => {
    await expect(page).toHaveURL(/reserve\.php/);
    await expect(page.locator('table.table tbody tr')).toHaveCount(5);
});
