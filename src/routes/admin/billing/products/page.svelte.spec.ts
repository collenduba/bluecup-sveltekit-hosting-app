import { page } from 'vitest/browser';
import { describe, it, expect, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

// Mock convex-svelte
vi.mock('convex-svelte', () => ({
	useQuery: vi.fn().mockReturnValue({ data: [], isLoading: false, error: null }),
	useConvexClient: vi.fn()
}));

describe('Admin Products Page', () => {
	it('renders the product management header', async () => {
		render(Page);
		const heading = page.getByText('Product Management');
		await expect.element(heading).toBeInTheDocument();
	});

	it('shows the add product button', async () => {
		render(Page);
		const button = page.getByRole('button', { name: /Add Product/i });
		await expect.element(button).toBeInTheDocument();
	});
});
