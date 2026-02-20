import { page } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

// Mock convex-svelte
vi.mock('convex-svelte', () => ({
	useConvexClient: vi.fn().mockReturnValue({
		mutation: vi.fn().mockResolvedValue(undefined),
		query: vi.fn().mockResolvedValue(null)
	})
}));

// Mock the auth hook
vi.mock('@mmailaender/convex-better-auth-svelte/svelte', () => ({
	useAuth: vi.fn().mockReturnValue({
		isAuthenticated: false,
		user: null
	})
}));

describe('/signin/+page.svelte', () => {
	it('should render without crashing', async () => {
		const { container } = render(Page);

		// The page should render without errors
		expect(container).toBeInTheDocument();
	});

	it('should have the signin page structure', async () => {
		const { container } = render(Page);

		// Verify the page rendered with content
		expect(container.querySelector('div')).toBeInTheDocument();
	});
});
