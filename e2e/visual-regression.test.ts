import { test, expect } from '@playwright/test';

test.describe('Visual Regression Tests - Public Pages', () => {
	test('home page should match snapshot', async ({ page }) => {
		await page.goto('/');

		// Wait for any animations to complete
		await page.waitForTimeout(500);

		// Take screenshot
		await expect(page).toHaveScreenshot('home-page.png', {
			fullPage: true,
			maxDiffPixels: 100 // Allow some minor differences
		});
	});

	test('signin page should match snapshot', async ({ page }) => {
		await page.goto('/signin');

		await page.waitForTimeout(500);

		await expect(page).toHaveScreenshot('signin-page.png', {
			fullPage: true,
			maxDiffPixels: 100
		});
	});

	test('home page dark mode should match snapshot', async ({ page }) => {
		await page.goto('/');

		// Enable dark mode
		await page.evaluate(() => {
			document.documentElement.classList.add('dark');
		});

		await page.waitForTimeout(500);

		await expect(page).toHaveScreenshot('home-page-dark.png', {
			fullPage: true,
			maxDiffPixels: 100
		});
	});
});

test.describe('Visual Regression Tests - Admin Pages', () => {
	test.beforeEach(async ({ page }) => {
		// Mock authentication
		await page.goto('/');
		await page.evaluate(() => {
			localStorage.setItem('auth', JSON.stringify({ user: { id: 'admin:123', role: 'admin' } }));
		});
	});

	test('admin dashboard should match snapshot', async ({ page }) => {
		await page.goto('/admin');

		// Wait for data to load
		await page.waitForSelector('text=Total Revenue', { timeout: 10000 }).catch(() => {});
		await page.waitForTimeout(500);

		await expect(page).toHaveScreenshot('admin-dashboard.png', {
			fullPage: true,
			maxDiffPixels: 200
		});
	});

	test('admin monitoring page should match snapshot', async ({ page }) => {
		await page.goto('/admin/monitoring');

		await page.waitForTimeout(500);

		await expect(page).toHaveScreenshot('admin-monitoring-page.png', {
			fullPage: true,
			maxDiffPixels: 200
		});
	});

	test('admin settings page should match snapshot', async ({ page }) => {
		await page.goto('/admin/settings');

		await page.waitForTimeout(500);

		await expect(page).toHaveScreenshot('admin-settings-page.png', {
			fullPage: true,
			maxDiffPixels: 100
		});
	});

	test('admin security page should match snapshot', async ({ page }) => {
		await page.goto('/admin/security');

		// Wait for data to load
		await page.waitForSelector('text=CSP Violation', { timeout: 10000 }).catch(() => {});
		await page.waitForTimeout(500);

		await expect(page).toHaveScreenshot('admin-security-page.png', {
			fullPage: true,
			maxDiffPixels: 200
		});
	});
});

test.describe('Visual Regression - Component States', () => {
	test('button states should match snapshots', async ({ page }) => {
		await page.goto('/');

		// Find a button
		const button = page.locator('button').first();
		const count = await button.count();

		if (count > 0) {
			// Default state
			await expect(button.first()).toHaveScreenshot('button-default.png');

			// Hover state
			await button.first().hover();
			await expect(button.first()).toHaveScreenshot('button-hover.png');

			// Focus state
			await button.first().focus();
			await expect(button.first()).toHaveScreenshot('button-focus.png');
		}
	});

	test('form input states should match snapshots', async ({ page }) => {
		await page.goto('/signin');

		const input = page.locator('input').first();
		const count = await input.count();

		if (count > 0) {
			// Default state
			await expect(input.first()).toHaveScreenshot('input-default.png');

			// Focus state
			await input.first().focus();
			await expect(input.first()).toHaveScreenshot('input-focus.png');
		}
	});
});

test.describe('Visual Regression - Glassmorphism Effects', () => {
	test('glassmorphism cards should render correctly', async ({ page }) => {
		await page.goto('/admin/settings');

		// Wait for cards to load
		await page.waitForSelector('.rounded-xl, [class*="rounded-xl"]', { timeout: 10000 }).catch(() => {});
		await page.waitForTimeout(500);

		// Capture settings cards
		const cards = page.locator('.rounded-xl').first();
		await expect(cards).toHaveScreenshot('glassmorphism-card.png', {
			maxDiffPixels: 50
		});
	});

	test('backdrop blur effects should render correctly', async ({ page }) => {
		await page.goto('/admin');

		await page.waitForTimeout(500);

		// Capture elements with backdrop blur
		const blurElements = page.locator('[class*="backdrop"], [class*="blur"]').first();
		const count = await blurElements.count();

		if (count > 0) {
			await expect(blurElements).toHaveScreenshot('backdrop-blur-effect.png', {
				maxDiffPixels: 100
			});
		}
	});
});

test.describe('Visual Regression - Responsive Screenshots', () => {
	test('home page should match mobile snapshot', async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 667 });
		await page.goto('/');

		await page.waitForTimeout(500);

		await expect(page).toHaveScreenshot('home-page-mobile.png', {
			fullPage: true,
			maxDiffPixels: 100
		});
	});

	test('home page should match tablet snapshot', async ({ page }) => {
		await page.setViewportSize({ width: 768, height: 1024 });
		await page.goto('/');

		await page.waitForTimeout(500);

		await expect(page).toHaveScreenshot('home-page-tablet.png', {
			fullPage: true,
			maxDiffPixels: 100
		});
	});

	test('admin dashboard should match mobile snapshot', async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 667 });
		await page.goto('/admin');

		await page.waitForTimeout(500);

		await expect(page).toHaveScreenshot('admin-dashboard-mobile.png', {
			fullPage: true,
			maxDiffPixels: 200
		});
	});
});
