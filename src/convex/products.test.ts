import { describe, it, expect, vi, beforeEach } from 'vitest';
import { listActiveProductsHandler } from './products';

describe('Products Queries', () => {
	let ctx: any;

	beforeEach(() => {
		const mockProductsQuery = {
			filter: vi.fn().mockReturnThis(),
			collect: vi.fn().mockResolvedValue([
				{ stripeProductId: 'prod_1', active: true, name: 'Product 1' },
				{ stripeProductId: 'prod_2', active: true, name: 'Product 2' }
			])
		};
		const mockPricesQuery = {
			filter: vi.fn().mockReturnThis(),
			collect: vi.fn().mockResolvedValue([
				{ stripeProductId: 'prod_1', active: true, stripePriceId: 'price_1' },
				{ stripeProductId: 'prod_1', active: true, stripePriceId: 'price_1_2' },
				{ stripeProductId: 'prod_2', active: true, stripePriceId: 'price_2' }
			])
		};

		ctx = {
			db: {
				query: vi.fn().mockImplementation((table) => {
					if (table === 'products') return mockProductsQuery;
					if (table === 'prices') return mockPricesQuery;
					return null;
				})
			}
		};
	});

	it('should list all active products with their respective active prices', async () => {
		const result = await listActiveProductsHandler(ctx);

		expect(result).toHaveLength(2);
		expect(result[0].prices).toHaveLength(2);
		expect(result[1].prices).toHaveLength(1);
		expect(result[0].name).toBe('Product 1');
	});
});
