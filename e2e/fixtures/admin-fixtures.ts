/**
 * E2E Test Fixtures for Admin Operations
 *
 * Provides reusable fixtures for admin-related E2E tests.
 */

import { test as base } from '@playwright/test';

export type AdminFixture = {
	/**
	 * Navigate to admin dashboard
	 */
	goToAdminDashboard: () => Promise<void>;

	/**
	 * Navigate to admin users page
	 */
	goToAdminUsers: () => Promise<void>;

	/**
	 * Navigate to admin organizations page
	 */
	goToAdminOrganizations: () => Promise<void>;

	/**
	 * Navigate to admin monitoring page
	 */
	goToAdminMonitoring: () => Promise<void>;

	/**
	 * Check if user has admin access
	 */
	hasAdminAccess: () => Promise<boolean>;

	/**
	 * Get admin dashboard stats
	 */
	getDashboardStats: () => Promise<{
		totalUsers: number;
		totalOrganizations: number;
		totalRevenue: number;
	}>;
};

export const test = base.extend<AdminFixture>({
	goToAdminDashboard: async ({ page }, use) => {
		const goToFn = async () => {
			await page.goto('/admin');
			await page.waitForSelector('h1:has-text("Admin Dashboard")');
		};
		await use(goToFn);
	},

	goToAdminUsers: async ({ page }, use) => {
		const goToFn = async () => {
			await page.goto('/admin/users');
			await page.waitForSelector('h1:has-text("Users")');
		};
		await use(goToFn);
	},

	goToAdminOrganizations: async ({ page }, use) => {
		const goToFn = async () => {
			await page.goto('/admin/organizations');
			await page.waitForSelector('h1:has-text("Organizations")');
		};
		await use(goToFn);
	},

	goToAdminMonitoring: async ({ page }, use) => {
		const goToFn = async () => {
			await page.goto('/admin/monitoring');
			await page.waitForSelector('h1:has-text("Monitoring")');
		};
		await use(goToFn);
	},

	hasAdminAccess: async ({ page }, use) => {
		const checkAccess = async () => {
			await page.goto('/admin');
			const url = page.url();
			return url.includes('/admin');
		};
		await use(checkAccess);
	},

	getDashboardStats: async ({ page }, use) => {
		const getStats = async () => {
			await page.goto('/admin');

			// Extract stats from dashboard cards
			const totalUsers = await page
				.locator('[data-testid="stat-total-users"]')
				.textContent()
				.then((t) => parseInt(t?.replace(/,/g, '') || '0', 10));

			const totalOrganizations = await page
				.locator('[data-testid="stat-total-orgs"]')
				.textContent()
				.then((t) => parseInt(t?.replace(/,/g, '') || '0', 10));

			const totalRevenue = await page
				.locator('[data-testid="stat-revenue"]')
				.textContent()
				.then((t) => parseFloat(t?.replace(/[$,]/g, '') || '0', 10));

			return { totalUsers, totalOrganizations, totalRevenue };
		};
		await use(getStats);
	}
});

export { expect } from '@playwright/test';
