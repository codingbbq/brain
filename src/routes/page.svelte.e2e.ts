import { expect, test } from '@playwright/test';

test('shows the book title as the heading', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('h1')).toHaveText('How to Get Rich');
});

test('shows the quote', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('blockquote')).toContainText('Knowledge learned the hard way');
});