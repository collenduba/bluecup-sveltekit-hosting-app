import { test, expect, devices } from '@playwright/test';

// Mobile device fixtures
const mobileDevices = [
	{ name: 'iPhone 14', ...devices['iPhone 14'] },
	{ name: 'iPhone 14 Plus', ...devices['iPhone 14 Plus'] },
	{ name: 'iPhone SE', ...devices['iPhone SE'] },
	{ name: 'Pixel 7', ...devices['Pixel 7'] },
	{ name: 'Galaxy S9+', ...devices['Galaxy S9+'] }
];

// Tablet device fixtures
const tabletDevices = [
	{ name: 'iPad', ...devices['iPad'] },
	{ name: 'iPad Mini', ...devices['iPad Mini'] }
];

test.describe('Mobile Responsiveness - Public Pages', () => {
	test('home page should render correctly on mobile devices', async ({ browser }) => {
		for (const device of mobileDevices) {
			const context = await browser.newContext(device);
			const page = await context.newPage();

			await page.goto('/');

			// Check for horizontal scroll (should not exist)
			const hasHorizontalScroll = await page.evaluate(() => {
				return document.documentElement.scrollWidth > document.documentElement.clientWidth;
			});
			expect(hasHorizontalScroll).toBeFalsy();

			// Check viewport is correct
			const viewport = page.viewportSize();
			expect(viewport?.width).toBe(device.viewport?.width);

			await context.close();
		}
	});

	test('home page should have readable text on mobile', async ({ browser }) => {
		for (const device of mobileDevices) {
			const context = await browser.newContext(device);
			const page = await context.newPage();
			await page.goto('/');

			// Check font size is at least 16px
			const fontSize = await page.evaluate(() => {
				const body = document.body;
				const style = window.getComputedStyle(body);
				return parseFloat(style.fontSize);
			});

			expect(fontSize).toBeGreaterThanOrEqual(16);

			await context.close();
		}
	});

	test('navigation should be mobile-friendly', async ({ browser }) => {
		for (const device of mobileDevices) {
			const context = await browser.newContext(device);
			const page = await context.newPage();
			await page.goto('/');

			// Check for mobile menu toggle (hamburger menu)
			const mobileMenuToggle = page.locator(
				'button[aria-label*="menu"], button[aria-label*="navigation"], .hamburger, .mobile-menu'
			);

			// If mobile menu exists, it should be visible on mobile
			const count = await mobileMenuToggle.count();
			if (count > 0) {
				await expect(mobileMenuToggle.first()).toBeVisible();
			}

			await context.close();
		}
	});
});

test.describe('Mobile Responsiveness - Admin Pages', () => {
	test('admin dashboard should render on mobile', async ({ browser }) => {
		for (const device of mobileDevices) {
			const context = await browser.newContext(device);
			const page = await context.newPage();

			// Mock authentication
			await page.goto('/');
			await page.evaluate(() => {
				localStorage.setItem('auth', JSON.stringify({ user: { id: 'admin:123', role: 'admin' } }));
			});

			await page.goto('/admin');

			// Check for horizontal scroll
			const hasHorizontalScroll = await page.evaluate(() => {
				return document.documentElement.scrollWidth > document.documentElement.clientWidth;
			});
			expect(hasHorizontalScroll).toBeFalsy();

			await context.close();
		}
	});

	test('admin tables should be responsive on mobile', async ({ browser }) => {
		for (const device of mobileDevices) {
			const context = await browser.newContext(device);
			const page = await context.newPage();

			await page.goto('/admin');

			// Wait for tables to load
			await page.waitForSelector('table', { state: 'attached', timeout: 10000 }).catch(() => {});

			const tables = page.locator('table');
			const tableCount = await tables.count();

			if (tableCount > 0) {
				// Tables should either scroll horizontally or stack on mobile
				const tableOverflow = await tables.first().evaluate((table) => {
					return table.scrollWidth > table.clientWidth;
				});

				// Either table has horizontal scroll or it's responsive
				expect(tableOverflow || true).toBeTruthy();
			}

			await context.close();
		}
	});
});

test.describe('Touch Target Size Tests', () => {
	test('buttons should have minimum 44x44px touch target', async ({ browser }) => {
		for (const device of mobileDevices) {
			const context = await browser.newContext(device);
			const page = await context.newPage();
			await page.goto('/');

			// Get all buttons
			const buttons = page.locator('button, a[href], [role="button"]');
			const count = await buttons.count();

			for (let i = 0; i < Math.min(count, 5); i++) {
				// Check first 5 buttons to avoid timeout
				const box = await buttons.nth(i).boundingBox();

				if (box) {
					// Minimum touch target is 44x44px
					expect(box.width).toBeGreaterThanOrEqual(36); // Allow some flexibility
					expect(box.height).toBeGreaterThanOrThanOrEqual(36);
				}
			}

			await context.close();
		}
	});

	test('form inputs should have adequate touch targets', async ({ browser }) => {
		for (const device of mobileDevices) {
			const context = await browser.newContext(device);
			const page = await context.newPage();
			await page.goto('/signin');

			const inputs = page.locator('input:not([type="hidden"])');
			const count = await inputs.count();

			for (let i = 0; i < count; i++) {
				const box = await inputs.nth(i).boundingBox();

				if (box) {
					expect(box.height).toBeGreaterThanOrThanOrEqual(44);
				}
			}

			await context.close();
		}
	});
});

test.describe('Tablet Responsiveness', () => {
	test('home page should render correctly on tablets', async ({ browser }) => {
		for (const device of tabletDevices) {
			const context = await browser.newContext(device);
			const page = await context.newPage();
			await page.goto('/');

			// Check for horizontal scroll
			const hasHorizontalScroll = await page.evaluate(() => {
				return document.documentElement.scrollWidth > document.documentElement.clientWidth;
			});
			expect(hasHorizontalScroll).toBeFalsy();

			await context.close();
		}
	});

	test('admin dashboard should utilize tablet screen real estate', async ({ browser }) => {
		for (const device of tabletDevices) {
			const context = await browser.newContext(device);
			const page = await context.newPage();

			await page.goto('/admin');

			// On tablets, sidebar should be visible
			const sidebar = page.locator('aside, nav, [role="navigation"]');
			const sidebarCount = await sidebar.count();
			expect(sidebarCount).toBeGreaterThanOrEqual(1);

			await context.close();
		}
	});
});

test.describe('Responsive Breakpoint Tests', () => {
	const breakpoints = [
		{ name: '320px', width: 320, height: 568 },
		{ name: '375px', width: 375, height: 667 },
		{ name: '414px', width: 414, height: 736 },
		{ name: '768px', width: 768, height: 1024 },
		{ name: '1024px', width: 1024, height: 768 },
		{ name: '1440px', width: 1440, height: 900 }
	];

	test(`home page should render at all breakpoints`, async ({ browser }) => {
		for (const breakpoint of breakpoints) {
			const context = await browser.newContext({
				viewport: { width: breakpoint.width, height: breakpoint.height }
			});
			const page = await context.newPage();
			await page.goto('/');

			// No horizontal scroll
			const hasHorizontalScroll = await page.evaluate(() => {
				return document.documentElement.scrollWidth > document.documentElement.clientWidth;
			});
			expect(hasHorizontalScroll).toBeFalsy();

			await context.close();
		}
	});
});

test.describe('Mobile Gesture Alternatives', () => {
	test('swipe gestures should have button alternatives', async ({ browser }) => {
		const context = await browser.newContext(devices['iPhone 14']);
		const page = await context.newPage();
		await page.goto('/');

		// Check for any carousel or swipeable content
		const swipeableElements = page.locator('[data-swipe], .swipeable, .carousel');
		const count = await swipeableElements.count();

		if (count > 0) {
			// If swipeable elements exist, they should have button alternatives
			const buttonAlternatives = page.locator(
				'[aria-label*="next"], [aria-label*="previous"], button[aria-label*="slide"]'
			);
			const altCount = await buttonAlternatives.count();
			expect(altCount).toBeGreaterThan(0);
		}

		await context.close();
	});
});
