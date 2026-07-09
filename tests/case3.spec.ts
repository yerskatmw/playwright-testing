import {test, expect} from '@playwright/test';

test('BlazeDemo - Portland to Rome shows 5 flights', async ({page}) => {
    // Step 1: Navigate to BlazeDemo
    await page.goto('https://blazedemo.com');
    await expect(page).toHaveTitle('BlazeDemo');

    // Step 2: Search flights from Portland to Rome
    await page.locator('select[name="fromPort"]').selectOption('Portland');
    await page.locator('select[name="toPort"]').selectOption('Rome');
    await page.getByRole('button', {name: 'Find Flights'}).click();

    // Step 3: Validate landing page displays 5 flights
    await expect(page).toHaveURL(/reserve\.php/);
    await expect(page.locator('h3')).toHaveText('Flights from Portland to Rome: ');
    await expect(page.locator('table.table tbody tr')).toHaveCount(5);
});
