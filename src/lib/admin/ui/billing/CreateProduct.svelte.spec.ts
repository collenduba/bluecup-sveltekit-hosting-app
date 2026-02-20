import { page } from 'vitest/browser';
import { describe, it, expect, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import CreateProduct from './CreateProduct.svelte';

// Mock convex-svelte
vi.mock('convex-svelte', () => ({
	useConvexClient: vi.fn().mockReturnValue({
		action: vi.fn().mockResolvedValue({ productId: 'prod_123' })
	})
}));

describe('CreateProduct Component', () => {
	it('renders all form fields', async () => {
		render(CreateProduct);
		
		await expect.element(page.getByLabelText(/Product Name/i)).toBeInTheDocument();
		await expect.element(page.getByLabelText(/Price/i)).toBeInTheDocument();
		await expect.element(page.getByLabelText(/Description/i)).toBeInTheDocument();
		await expect.element(page.getByLabelText(/Billing Interval/i)).toBeInTheDocument();
		await expect.element(page.getByLabelText(/Currency/i)).toBeInTheDocument();
	});

	it('shows the create button', async () => {
		render(CreateProduct);
		await expect.element(page.getByRole('button', { name: /Create Product/i })).toBeInTheDocument();
	});
});
