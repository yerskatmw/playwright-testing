import { test, expect } from '@playwright/test';

test('Amazon Category Selection Validation', async ({ page }) => {
    // 1. Navigate to "https://amazon.com"
    await page.goto('https://www.amazon.com');
    await page.waitForTimeout(3000);

    // Handle intermediate "Continue" button if it appears
    const continueBtn = page.getByRole('button', { name: 'Continue' });
    try {
        if (await continueBtn.isVisible({ timeout: 5000 })) {
            await continueBtn.click();
            await page.waitForTimeout(3000);
        }
    } catch (e) {
        // If it doesn't appear, continue with the test
    }

    // The category dropdown is typically #searchDropdownBox
    const categoryDropdown = page.locator('#searchDropdownBox');
    await expect(categoryDropdown).toBeVisible();

    // 2. Validate category list box is having "All Departments" as default option selected
    await expect(categoryDropdown).toHaveValue('search-alias=aps');
    const selectedOptionText = await categoryDropdown.evaluate((el: HTMLSelectElement) => el.options[el.selectedIndex].text);
    expect(selectedOptionText).toBe('All Departments');
    await page.waitForTimeout(3000);

    // 3. Select "Electronics"
    await categoryDropdown.selectOption({ label: 'Electronics' });
    await page.waitForTimeout(3000);

    // 4. Now validate selection is "Electronics"
    const updatedOptionText = await categoryDropdown.evaluate((el: HTMLSelectElement) => el.options[el.selectedIndex].text);
    expect(updatedOptionText).toBe('Electronics');
    await page.waitForTimeout(3000);
});
