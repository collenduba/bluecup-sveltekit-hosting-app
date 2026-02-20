import { page } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

// Mock the admin permissions hook
vi.mock('$lib/admin/utils/auth.svelte', () => ({
	useAdminPermissions: vi.fn().mockReturnValue({
		isSuperAdmin: true
	})
}));

describe('/admin/settings/+page.svelte - Global Settings', () => {
	it('renders the settings page with heading', async () => {
		render(Page, { props: { data: { initialData: {} } } as any });

		const heading = page.getByRole('heading', { level: 1, name: 'Global Settings' });
		await expect.element(heading).toBeInTheDocument();
	});

	it('displays settings description', async () => {
		render(Page, { props: { data: { initialData: {} } } as any });

		const description = page.getByText('Configure platform-wide settings and administrative controls.');
		await expect.element(description).toBeInTheDocument();
	});

	it('renders settings categories grid', async () => {
		render(Page, { props: { data: { initialData: {} } } as any });

		// Check for Feature Flags category (always visible)
		const featureFlags = page.getByText('Feature Flags');
		await expect.element(featureFlags).toBeInTheDocument();

		const featureFlagsDesc = page.getByText('Toggle platform features for specific users or organizations.');
		await expect.element(featureFlagsDesc).toBeInTheDocument();
	});

	it('shows Roles & Permissions for super admins', async () => {
		render(Page, { props: { data: { initialData: {} } } as any });

		// Since we mocked isSuperAdmin as true, this should be visible
		const rolesPermissions = page.getByText('Roles & Permissions');
		await expect.element(rolesPermissions).toBeInTheDocument();

		const rolesDesc = page.getByText('Manage administrative roles and their granular permissions.');
		await expect.element(rolesDesc).toBeInTheDocument();
	});

	it('renders settings cards as clickable links', async () => {
		render(Page, { props: { data: { initialData: {} } } as any });

		// Check for links to settings pages
		const featureFlagsLink = page.getByRole('link', { name: /Feature Flags/i });
		await expect.element(featureFlagsLink).toHaveAttribute('href', '/admin/settings/feature-flags');
	});

	it('displays icons for each settings category', async () => {
		const { container } = render(Page, { props: { data: { initialData: {} } } as any });

		// Icons should be present in the DOM (SVG elements from lucide-svelte)
		const icons = container.querySelectorAll('svg');
		expect(icons.length).toBeGreaterThanOrEqual(1);
	});
});
