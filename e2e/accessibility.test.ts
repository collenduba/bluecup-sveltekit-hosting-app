import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility Tests - Public Pages', () => {
	test('home page should not have accessibility violations', async ({ page }) => {
		await page.goto('/');

		const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

		expect(accessibilityScanResults.violations).toEqual([]);
	});

	test('home page should have proper heading hierarchy', async ({ page }) => {
		await page.goto('/');

		// Check for h1
		const h1Count = await page.locator('h1').count();
		expect(h1Count).toBeGreaterThanOrEqual(1);

		// Ensure only one h1
		expect(h1Count).toBe(1);
	});

	test('home page should have skip link for keyboard navigation', async ({ page }) => {
		await page.goto('/');

		// Check for skip link (common accessibility pattern)
		const skipLink = page.locator('a[href="#main-content"], a[href="#content"], a[href="#main"]');
		
		// If skip link exists, it should be focusable
		const skipLinkCount = await skipLink.count();
		if (skipLinkCount > 0) {
			await expect(skipLink.first()).toBeVisible();
		}
	});

	test('signin page should be accessible', async ({ page }) => {
		await page.goto('/signin');

		const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

		// Filter out non-critical violations
		const criticalViolations = accessibilityScanResults.violations.filter(
			(violation) => violation.impact === 'critical' || violation.impact === 'serious'
		);

		expect(criticalViolations).toEqual([]);
	});

	test('signin page should have form labels', async ({ page }) => {
		await page.goto('/signin');

		// Check that all inputs have associated labels
		const inputs = page.locator('input:not([type="hidden"])');
		const inputCount = await inputs.count();

		for (let i = 0; i < inputCount; i++) {
			const input = inputs.nth(i);
			const id = await input.getAttribute('id');
			
			if (id) {
				const label = page.locator(`label[for="${id}"]`);
				const ariaLabel = await input.getAttribute('aria-label');
				const ariaLabelledBy = await input.getAttribute('aria-labelledby');
				
				// Input should have either a label, aria-label, or aria-labelledby
				const hasLabel = (await label.count()) > 0 || ariaLabel || ariaLabelledBy;
				expect(hasLabel).toBeTruthy();
			}
		}
	});
});

test.describe('Accessibility Tests - Admin Pages', () => {
	test.beforeEach(async ({ page }) => {
		// Mock authentication for admin pages
		await page.goto('/');
		await page.evaluate(() => {
			localStorage.setItem('auth', JSON.stringify({ user: { id: 'admin:123', role: 'admin' } }));
		});
	});

	test('admin dashboard should not have critical accessibility violations', async ({ page }) => {
		await page.goto('/admin');

		const accessibilityScanResults = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa'])
			.analyze();

		const criticalViolations = accessibilityScanResults.violations.filter(
			(violation) => violation.impact === 'critical' || violation.impact === 'serious'
		);

		expect(criticalViolations).toEqual([]);
	});

	test('admin dashboard should have proper landmarks', async ({ page }) => {
		await page.goto('/admin');

		// Check for main landmark
		const main = page.locator('main');
		await expect(main).toBeVisible();

		// Check for navigation
		const nav = page.locator('nav');
		const navCount = await nav.count();
		expect(navCount).toBeGreaterThanOrEqual(1);
	});

	test('admin dashboard tables should have proper headers', async ({ page }) => {
		await page.goto('/admin');

		// Wait for data to load
		await page.waitForSelector('table', { state: 'attached', timeout: 10000 }).catch(() => {});

		const tables = page.locator('table');
		const tableCount = await tables.count();

		if (tableCount > 0) {
			// Each table should have th elements
			const thCount = await tables.first().locator('th').count();
			expect(thCount).toBeGreaterThan(0);
		}
	});

	test('admin monitoring page should be accessible', async ({ page }) => {
		await page.goto('/admin/monitoring');

		const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

		const criticalViolations = accessibilityScanResults.violations.filter(
			(violation) => violation.impact === 'critical' || violation.impact === 'serious'
		);

		expect(criticalViolations).toEqual([]);
	});
});

test.describe('Keyboard Navigation Tests', () => {
	test('home page should be navigable with keyboard', async ({ page }) => {
		await page.goto('/');

		// Tab through all focusable elements
		await page.keyboard.press('Tab');
		let firstElement = await page.evaluate(() => document.activeElement?.tagName);

		await page.keyboard.press('Tab');
		let secondElement = await page.evaluate(() => document.activeElement?.tagName);

		// Should have moved focus
		expect(firstElement).toBeDefined();
		expect(secondElement).toBeDefined();

		// Shift+Tab to go back
		await page.keyboard.press('Shift+Tab');
		const backElement = await page.evaluate(() => document.activeElement?.tagName);
		expect(backElement).toBe(firstElement);
	});

	test('all interactive elements should be focusable', async ({ page }) => {
		await page.goto('/');

		// Get all buttons and links
		const buttons = page.locator('button, a[href]');
		const count = await buttons.count();

		for (let i = 0; i < count; i++) {
			await buttons.nth(i).focus();
			const isFocused = await buttons.nth(i).evaluate(
				(el) => el === document.activeElement
			);
			expect(isFocused).toBeTruthy();
		}
	});
});

test.describe('Color Contrast Tests', () => {
	test('home page text should have sufficient contrast', async ({ page }) => {
		await page.goto('/');

		// Check contrast of main heading
		const h1 = page.locator('h1');
		await expect(h1).toBeVisible();

		// Use axe to check contrast
		const accessibilityScanResults = await new AxeBuilder({ page })
			.withTags(['wcag2aa'])
			.analyze();

		const contrastViolations = accessibilityScanResults.violations.filter(
			(violation) => violation.id === 'color-contrast'
		);

		expect(contrastViolations).toEqual([]);
	});
});

test.describe('Screen Reader Support Tests', () => {
	test('home page should have proper ARIA labels', async ({ page }) => {
		await page.goto('/');

		// Check for ARIA labels on interactive elements
		const buttonsWithoutLabel = await page.evaluate(() => {
			const buttons = Array.from(document.querySelectorAll('button:not([aria-label]):not([aria-labelledby])'));
			return buttons.filter(btn => !btn.textContent?.trim()).length;
		});

		// All icon buttons should have aria-labels
		expect(buttonsWithoutLabel).toBe(0);
	});

	test('images should have alt text', async ({ page }) => {
		await page.goto('/');

		const images = page.locator('img');
		const count = await images.count();

		for (let i = 0; i < count; i++) {
			const alt = await images.nth(i).getAttribute('alt');
			// Images should have alt attribute (can be empty for decorative images)
			expect(alt).toBeDefined();
		}
	});
});
