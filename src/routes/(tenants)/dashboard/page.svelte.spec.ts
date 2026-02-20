import { page } from 'vitest/browser';
import { describe, it, expect, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';
import { api } from '../../../convex/_generated/api';

// Mock convex-svelte
vi.mock('convex-svelte', () => ({
	useQuery: vi.fn().mockImplementation((fn) => {
		// Extremely simple mock for verification
		return {
			data: {
				members: [],
				webhooks: true,
				customDomains: false
			},
			isLoading: false,
			error: null
		};
	}),
	useConvexClient: vi.fn()
}));

// Mock @mmailaender/convex-better-auth-svelte/svelte
vi.mock('@mmailaender/convex-better-auth-svelte/svelte', () => ({
	useAuth: vi.fn().mockReturnValue({
		isAuthenticated: true,
		user: { _id: 'user:123' }
	})
}));

describe('Dashboard Page', () => {
	it('renders the dashboard stats grid', async () => {
		render(Page, { props: { data: { initialData: {} } } as any });
		const heading = page.getByText('Total Members');
		await expect.element(heading).toBeInTheDocument();
	});

	it('shows the locked state for premium features the user does not have', async () => {
		render(Page, { props: { data: { initialData: {} } } as any });
		
		// Webhooks should be unlocked
		const webhookIcon = page.getByText('webhook');
		await expect.element(webhookIcon.first()).toBeInTheDocument();

		// Custom Domain should be locked
		const domainIcons = page.getByText('lock');
		// We expect at least one lock icon if customDomains are false
		await expect.element(domainIcons.first()).toBeInTheDocument();
	});
});
