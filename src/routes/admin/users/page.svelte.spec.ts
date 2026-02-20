import { page } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

// Mock useQuery
vi.mock('convex-svelte', () => ({
	useQuery: () => ({
		isLoading: false,
		data: {
			page: [
				{ _id: '1', name: 'User 1', email: 'user1@example.com', createdAt: Date.now(), isPlatformOperator: false },
				{ _id: '2', name: 'User 2', email: 'user2@example.com', createdAt: Date.now(), isPlatformOperator: true }
			],
			isDone: true,
			continueCursor: ''
		}
	})
}));

describe('/admin/users/+page.svelte', () => {
	it('should render the DataView component', async () => {
		render(Page);

		const dataView = page.getByTestId('data-view-container');
		await expect.element(dataView).toBeInTheDocument();
	});
});
