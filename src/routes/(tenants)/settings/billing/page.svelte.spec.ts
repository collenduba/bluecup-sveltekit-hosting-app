import { page } from 'vitest/browser';
import { describe, it, expect, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

// Mock convex-svelte
vi.mock('convex-svelte', () => ({
	useQuery: vi.fn().mockImplementation((fn) => {
		if (fn === 'listActiveProducts') {
			return { data: [], isLoading: false, error: null };
		}
		return { data: null, isLoading: false, error: null };
	}),
	useConvexClient: vi.fn()
}));

describe('Billing Settings Page', () => {
	it('renders the billing header', async () => {
		render(Page);
		const heading = page.getByText('Plan Selection');
		await expect.element(heading).toBeInTheDocument();
	});

	it('shows the monthly/annual toggle', async () => {
		render(Page);
		await expect.element(page.getByText('Monthly')).toBeInTheDocument();
		await expect.element(page.getByText('Annual')).toBeInTheDocument();
	});
});
