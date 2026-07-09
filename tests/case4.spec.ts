import { test, expect } from '@playwright/test';

test('Navigate to BlazeDemo and search for flights from Portland to Rome', async ({ page }) => {
  // 1. Navigate to "https://blazedemo.com"
  await page.goto('https://blazedemo.com');

  // 2. Search for flights from "Portland" to "Rome"
  await page.selectOption('select[name="fromPort"]', 'Portland');
  await page.selectOption('select[name="toPort"]', 'Rome');
  await page.click('input[type="submit"]');

  // 3. Validate on landing page there should be 5 flights displayed
  const flightRows = page.locator('table.table tbody tr');
  await expect(flightRows).toHaveCount(5);
});
