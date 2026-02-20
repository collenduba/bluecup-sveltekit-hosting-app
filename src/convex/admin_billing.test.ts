import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createProductHandler, listProductsHandler } from './admin';
import { ConvexError } from 'convex/values';

// Mock auth
vi.mock('./auth', async (importOriginal) => {
	const actual = await importOriginal<any>();
	return {
		...actual,
		authComponent: {
			safeGetAuthUser: vi.fn().mockResolvedValue({
				_id: 'user:admin',
				email: 'admin@example.com',
				role: 'admin'
			})
		}
	};
});

// Mock Stripe
const mockStripe = {
	products: {
		create: vi.fn().mockResolvedValue({ id: 'prod_123' })
	},
	prices: {
		create: vi.fn().mockResolvedValue({ id: 'price_123' })
	}
};
vi.mock('stripe', () => {
	return {
		default: function () {
			return mockStripe;
		}
	};
});

describe('Admin Billing CRUD', () => {
	let ctx: any;

	beforeEach(() => {
		process.env.ADMIN_EMAILS = 'admin@example.com';
		process.env.STRIPE_SECRET_KEY = 'sk_test_123';
		ctx = {
			db: {
				insert: vi.fn().mockResolvedValue('id_123'),
				query: vi.fn().mockReturnValue({
					collect: vi.fn().mockResolvedValue([])
				})
			},
			runMutation: vi.fn()
		};
	});

	it('createProduct action should call Stripe and run internal mutation', async () => {
		const args = {
			name: 'Pro Plan',
			description: 'Premium features',
			price: 2000,
			interval: 'month' as const
		};

		const result = await createProductHandler(ctx, args);

		expect(result).toEqual({ productId: 'prod_123', priceId: 'price_123' });
		expect(ctx.runMutation).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({
				stripeProductId: 'prod_123',
				stripePriceId: 'price_123',
				name: 'Pro Plan'
			})
		);
	});

	it('listProducts query should return combined products and prices', async () => {
		ctx.db.query.mockImplementation((table: string) => {
			if (table === 'products') {
				return {
					collect: vi.fn().mockResolvedValue([
						{ stripeProductId: 'prod_123', name: 'Pro Plan' }
					])
				};
			}
			if (table === 'prices') {
				return {
					collect: vi.fn().mockResolvedValue([
						{ stripeProductId: 'prod_123', stripePriceId: 'price_123', unitAmount: 2000 }
					])
				};
			}
			return { collect: vi.fn().mockResolvedValue([]) };
		});

		const result = await listProductsHandler(ctx as any);

		expect(result).toHaveLength(1);
		expect(result[0].prices).toHaveLength(1);
		expect(result[0].name).toBe('Pro Plan');
	});
});
