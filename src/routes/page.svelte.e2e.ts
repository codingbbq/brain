import { expect, test } from '@playwright/test';

test('has the page heading', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('h1')).toHaveText('Brain');
});

test('renders one card per quote', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('blockquote')).toHaveCount(4);
});

test('each card has its own like state', async ({ page }) => {
	await page.goto('/');
	const likes = page.getByRole('button', { name: 'Like quote' });

	await likes.first().click();
	await expect(likes.first()).toHaveAttribute('aria-pressed', 'true');
	await expect(likes.nth(1)).toHaveAttribute('aria-pressed', 'false');
});
