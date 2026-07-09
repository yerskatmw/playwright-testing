import {test, expect} from '@playwright/test';

test('TestGoogle', async ({page}) => {
    await page.goto('https://www.google.com');
    await expect(page).toHaveTitle("Google");
    let textBox = page.locator(`#APjFqb`);
    await textBox.highlight()

    await expect(textBox).toBeEnabled();
    await expect(textBox).toBeVisible();
    await expect(textBox).toHaveCount(1);

    await page.waitForTimeout(3000);
});

test('TestAmazon', async ({page}) => {
    await page.goto('https://www.amazon.com');

    await page.locator(`#searchDropdownBox`).selectOption({label:'Computers'});
    await page.locator(`#twotabsearchtextbox`).fill(`hp laptop`);
    await page.locator(`#nav-search-submit-button`).click();
    await page.waitForTimeout(3000);
    await page.screenshot({path:'image/amazon.png'});
});
