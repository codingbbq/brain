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

test('j and k move between cards', async ({ page }) => {
	await page.goto('/');
	const quotes = page.locator('blockquote');

	await expect(quotes.nth(0)).toBeInViewport();
	await page.keyboard.press('j');
	await expect(quotes.nth(1)).toBeInViewport();
	await page.keyboard.press('k');
	await expect(quotes.nth(0)).toBeInViewport();
});
