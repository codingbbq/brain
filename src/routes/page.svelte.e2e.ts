import { expect, test } from '@playwright/test';

test('has the page heading', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('h1')).toHaveText('Brain');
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

test('renders one card per entry in the book file', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('blockquote')).toHaveCount(6); // update when you add entries
});

test('renders markdown, not raw syntax', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('blockquote em').first()).toHaveText(
		'What kind of people get to become rich ?'
	);
	await expect(page.getByText('_What kind')).toHaveCount(0);
});

test('frontmatter does not leak into the feed', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByText('status: reading')).toHaveCount(0);
});
