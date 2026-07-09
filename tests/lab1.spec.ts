import {test, expect} from '@playwright/test';

test('BlazeDemo - search flights and validate 5 results', async ({page}) => {

    await page.goto('https://blazedemo.com');
    await expect(page).toHaveTitle('BlazeDemo');

    const departureCity = 'Boston';
    const destinationCity = 'London';

    await page.locator('select[name="fromPort"]').selectOption(departureCity);
    await page.locator('select[name="toPort"]').selectOption(destinationCity);
    await page.getByRole('button', {name: 'Find Flights'}).click();

    await expect(page).toHaveURL(/reserve\.php/);
    await expect(page.locator('h3')).toHaveText(
        `Flights from ${departureCity} to ${destinationCity}: `
    );

    const expectCount = 5;
    const flightRows = page.locator('table.table tbody tr');
    await expect(flightRows).toHaveCount(expectCount);
    await expect(
        page.getByRole('button', {name: 'Choose This Flight'})
    ).toHaveCount(expectCount);

    // await page.pause();
});
//
