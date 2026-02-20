/**
 * E2E Test Fixtures for Authentication Flows
 *
 * Provides reusable fixtures for authentication-related E2E tests.
 */

import { test as base } from '@playwright/test';

export type AuthFixture = {
	/**
	 * Sign in with email and password
	 */
	signIn: (email: string, password: string) => Promise<void>;

	/**
	 * Sign out from the current session
	 */
	signOut: () => Promise<void>;

	/**
	 * Check if user is authenticated
	 */
	isAuthenticated: () => Promise<boolean>;

	/**
	 * Get current user email
	 */
	getUserEmail: () => Promise<string | null>;
};

export const test = base.extend<AuthFixture>({
	signIn: async ({ page }, use) => {
		const signInFn = async (email: string, password: string) => {
			await page.goto('/signin');
			await page.fill('input[type="email"]', email);
			await page.fill('input[type="password"]', password);
			await page.click('button[type="submit"]');
			await page.waitForURL(/\/dashboard|\/signin/);
		};
		await use(signInFn);
	},

	signOut: async ({ page }, use) => {
		const signOutFn = async () => {
			await page.goto('/settings');
			await page.click('button:has-text("Sign Out")');
			await page.waitForURL(/\/signin/);
		};
		await use(signOutFn);
	},

	isAuthenticated: async ({ page }, use) => {
		const checkAuth = async () => {
			await page.goto('/dashboard');
			const url = page.url();
			return !url.includes('/signin');
		};
		await use(checkAuth);
	},

	getUserEmail: async ({ page }, use) => {
		const getEmail = async () => {
			await page.goto('/settings');
			const emailElement = page.locator('[data-testid="user-email"]');
			if (await emailElement.count()) {
				return emailElement.textContent();
			}
			return null;
		};
		await use(getEmail);
	}
});

export { expect } from '@playwright/test';
