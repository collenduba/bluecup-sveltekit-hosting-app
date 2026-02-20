import { page } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

// Mock convex-svelte - return data for all queries
vi.mock('convex-svelte', () => ({
	useQuery: vi.fn().mockReturnValue({
		data: {
			// Stats data
			total: 125,
			new: 15,
			reviewed: 80,
			resolved: 25,
			ignored: 5,
			topBlockedUris: [
				{ uri: 'https://malicious.com/script.js', count: 45 },
				{ uri: 'https://ads.example.com/tracker.js', count: 30 }
			],
			topDirectives: [
				{ directive: 'script-src', count: 60 },
				{ directive: 'img-src', count: 35 }
			],
			// Violations data
			page: [
				{
					_id: 'violation:123',
					blockedUri: 'https://malicious.com/script.js',
					effectiveDirective: 'script-src',
					sourceFile: 'https://example.com/page.html',
					timestamp: Date.now() - 3600000,
					status: 'new'
				}
			]
		},
		isLoading: false,
		error: null
	}),
	useConvexClient: vi.fn().mockReturnValue({
		mutation: vi.fn().mockResolvedValue(undefined)
	})
}));

// Mock @mmailaender/convex-better-auth-svelte/svelte
vi.mock('@mmailaender/convex-better-auth-svelte/svelte', () => ({
	useAuth: vi.fn().mockReturnValue({
		isAuthenticated: true,
		user: { _id: 'admin:123', role: 'admin' }
	})
}));

// Mock toast
vi.mock('svelte-sonner', () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn()
	}
}));

describe('/admin/security/+page.svelte - CSP Violation Monitoring', () => {
	it('renders the CSP monitoring page with heading', async () => {
		render(Page);

		const heading = page.getByRole('heading', { level: 2, name: 'CSP Violation Monitoring' });
		await expect.element(heading).toBeInTheDocument();
	});

	it('displays statistics cards', async () => {
		render(Page);

		// Check for stat cards - use .first() to avoid strict mode violations
		const totalViolations = page.getByText('125').first();
		await expect.element(totalViolations).toBeInTheDocument();

		const newViolations = page.getByText('15').first();
		await expect.element(newViolations).toBeInTheDocument();

		const reviewedViolations = page.getByText('80').first();
		await expect.element(reviewedViolations).toBeInTheDocument();
	});

	it('shows top blocked URIs section', async () => {
		render(Page);

		const topBlockedUrisHeader = page.getByRole('heading', { name: 'Top Blocked URIs' });
		await expect.element(topBlockedUrisHeader).toBeInTheDocument();

		// Check for blocked URI entries - use text content within the section
		const topBlockedSection = page.getByRole('heading', { name: 'Top Blocked URIs' }).locator('..');
		const maliciousUri = topBlockedSection.getByText('https://malicious.com/script.js').first();
		await expect.element(maliciousUri).toBeInTheDocument();
	});

	it('shows top violated directives section', async () => {
		render(Page);

		const topDirectivesHeader = page.getByRole('heading', { name: 'Top Violated Directives' });
		await expect.element(topDirectivesHeader).toBeInTheDocument();

		// Check for directive entries - use text content within the section
		const topDirectivesSection = page.getByRole('heading', { name: 'Top Violated Directives' }).locator('..');
		const scriptSrc = topDirectivesSection.getByText('script-src').first();
		await expect.element(scriptSrc).toBeInTheDocument();
	});

	it('renders recent violations table', async () => {
		render(Page);

		const tableHeader = page.getByRole('heading', { name: 'Recent Violations (New)' });
		await expect.element(tableHeader).toBeInTheDocument();

		// Check table headers - use specific cell role to avoid strict mode violation
		const blockedUriHeader = page.getByRole('cell', { name: 'Blocked URI' });
		await expect.element(blockedUriHeader).toBeInTheDocument();

		const directiveHeader = page.getByRole('cell', { name: 'Directive' });
		await expect.element(directiveHeader).toBeInTheDocument();
	});

	it('displays action buttons for violations', async () => {
		render(Page);

		// Check for action buttons in the table - look for buttons within the violations table
		const violationsTable = page.getByRole('table');
		
		// Check for icon buttons by their role and position in the table
		const actionButtons = violationsTable.getByRole('button');
		await expect.element(actionButtons.first()).toBeInTheDocument();
		
		// Verify there are multiple action buttons (at least 3 for the one violation row)
		await expect.element(actionButtons.nth(2)).toBeInTheDocument();
	});

	it('shows clear old violations button', async () => {
		render(Page);

		const clearButton = page.getByRole('button', { name: 'Clear Old Violations' });
		await expect.element(clearButton).toBeInTheDocument();
	});

	it('displays description text', async () => {
		render(Page);

		const description = page.getByText('Monitor and manage Content Security Policy violations');
		await expect.element(description).toBeInTheDocument();
	});
});
