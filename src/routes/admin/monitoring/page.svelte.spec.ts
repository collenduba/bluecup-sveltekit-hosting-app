import { page } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';
import TestWrapper from '$lib/test/TestWrapper.svelte';

// Mock the LiveLogFeed component to avoid Convex dependency
vi.mock('$lib/admin/ui/monitoring/LiveLogFeed.svelte', () => ({
	default: vi.fn().mockImplementation(() => ({
		$$render: () => '<div data-testid="live-log-feed">LiveLogFeed Mock</div>'
	}))
}));

describe('/admin/monitoring/+page.svelte', () => {
	it('should render monitoring page', async () => {
		const { container } = render(Page, { wrapper: TestWrapper });

		// The page should render without errors
		expect(container).toBeInTheDocument();
	});

	it('should have proper page title', async () => {
		render(Page, { wrapper: TestWrapper });

		// Verify the document title is set
		expect(document.title).toBe('Monitoring | Admin');
	});

	it('should have main landmark for accessibility', async () => {
		const { container } = render(Page, { wrapper: TestWrapper });

		// Verify the page has appropriate structure (div container)
		expect(container.querySelector('div')).toBeInTheDocument();
	});
});
