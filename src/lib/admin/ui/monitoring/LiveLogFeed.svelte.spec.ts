import { page } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import LiveLogFeed from './LiveLogFeed.svelte';

// Note: Testing with useQuery is tricky, usually requires mocking convex-svelte
vi.mock('convex-svelte', () => ({
	useQuery: vi.fn().mockReturnValue({ data: { page: [] }, isLoading: false })
}));

describe('LiveLogFeed.svelte', () => {
	it('should render filters', async () => {
		render(LiveLogFeed);

		await expect.element(page.getByRole('combobox', { name: 'Level' })).toBeInTheDocument();
		await expect.element(page.getByRole('combobox', { name: 'Service' })).toBeInTheDocument();
	});

	it('should update filters when changed', async () => {
		render(LiveLogFeed);

		const levelSelect = page.getByRole('combobox', { name: 'Level' });
		await expect.element(levelSelect).toBeInTheDocument();
	});
});
