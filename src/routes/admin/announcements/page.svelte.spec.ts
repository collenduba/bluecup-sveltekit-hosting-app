import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

describe('/admin/announcements/+page.svelte', () => {
	it('should render announcements page', async () => {
		const { container } = render(Page, { props: { data: { initialData: {} } } as any });

		// The page should render without errors
		expect(container).toBeInTheDocument();
	});

	it('should have proper heading', async () => {
		render(Page, { props: { data: { initialData: {} } } as any });

		// Check for page heading
		const heading = page.getByRole('heading', { level: 1 });
		await expect.element(heading).toBeInTheDocument();
	});

	it('should have proper accessibility landmarks', async () => {
		const { container } = render(Page, { props: { data: { initialData: {} } } as any });

		// Check for heading as the main landmark indicator
		const heading = container.querySelector('h1');
		expect(heading).toBeInTheDocument();
	});
});
