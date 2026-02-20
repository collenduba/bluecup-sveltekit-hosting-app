/**
 * E2E Test Fixtures for Organization Management
 *
 * Provides reusable fixtures for organization-related E2E tests.
 */

import { test as base, expect } from '@playwright/test';

export type OrganizationFixture = {
	/**
	 * Create a new organization
	 */
	createOrganization: (name: string, slug: string) => Promise<void>;

	/**
	 * Delete current organization
	 */
	deleteOrganization: () => Promise<void>;

	/**
	 * Invite a member to the organization
	 */
	inviteMember: (email: string, role: string) => Promise<void>;

	/**
	 * Get current organization name
	 */
	getOrganizationName: () => Promise<string | null>;

	/**
	 * Get current organization members count
	 */
	getMembersCount: () => Promise<number>;
};

export const test = base.extend<OrganizationFixture>({
	createOrganization: async ({ page }, use) => {
		const createFn = async (name: string, slug: string) => {
			await page.goto('/organizations/new');
			await page.fill('input[name="name"]', name);
			await page.fill('input[name="slug"]', slug);
			await page.click('button:has-text("Create Organization")');
			await page.waitForURL(/\/organizations\//);
		};
		await use(createFn);
	},

	deleteOrganization: async ({ page }, use) => {
		const deleteFn = async () => {
			await page.goto('/settings');
			await page.click('button:has-text("Delete Organization")');
			await page.fill('input[placeholder="Type organization name"]', 'confirm');
			await page.click('button:has-text("Confirm Delete")');
			await page.waitForURL(/\/dashboard/);
		};
		await use(deleteFn);
	},

	inviteMember: async ({ page }, use) => {
		const inviteFn = async (email: string, role: string) => {
			await page.goto('/settings/members');
			await page.click('button:has-text("Invite Member")');
			await page.fill('input[type="email"]', email);
			await page.selectOption('select[name="role"]', role);
			await page.click('button:has-text("Send Invitation")');
			await page.waitForSelector('text=Invitation sent');
		};
		await use(inviteFn);
	},

	getOrganizationName: async ({ page }, use) => {
		const getName = async () => {
			await page.goto('/settings');
			const nameElement = page.locator('[data-testid="org-name"]');
			if (await nameElement.count()) {
				return nameElement.textContent();
			}
			return null;
		};
		await use(getName);
	},

	getMembersCount: async ({ page }, use) => {
		const getCount = async () => {
			await page.goto('/settings/members');
			const members = page.locator('[data-testid="member-row"]');
			return members.count();
		};
		await use(getCount);
	}
});

export { expect } from '@playwright/test';
