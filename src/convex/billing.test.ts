import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createCheckoutSessionHandler } from './billing';
import { ConvexError } from 'convex/values';

// Mock auth
vi.mock('./auth', async (importOriginal) => {
	const actual = await importOriginal<any>();
	return {
		...actual,
		authComponent: {
			getAuthUser: vi.fn().mockResolvedValue({
				_id: 'user:123',
				email: 'test@example.com',
				activeOrganizationId: 'org:123'
			}),
			getHeaders: vi.fn().mockResolvedValue({})
		}
	};
});

// Mock Stripe Component
const { mockStripeClient } = vi.hoisted(() => ({
	mockStripeClient: {
		getOrCreateCustomer: vi.fn().mockResolvedValue({ customerId: 'cus_123' }),
		createCheckoutSession: vi.fn().mockResolvedValue({ url: 'https://checkout.stripe.com/...' })
	}
}));

vi.mock('@convex-dev/stripe', () => {
	return {
		StripeSubscriptions: function () {
			return mockStripeClient;
		}
	};
});

// Mock generated API components
vi.mock('./_generated/api', () => ({
	components: {
		stripe: {},
		betterAuth: {
			adapter: {
				findOne: 'findOne'
			}
		}
	}
}));

describe('Stripe Checkout Actions', () => {
	let ctx: any;

	beforeEach(() => {
		ctx = {
			runQuery: vi.fn().mockImplementation((fn, args) => {
				if (args.model === 'member') {
					return { role: 'admin' };
				}
				return null;
			})
		};
	});

	it('should create a checkout session for an authorized user', async () => {
		const args = { priceId: 'price_123' };
		const result = await createCheckoutSessionHandler(ctx, args);

		expect(result.url).toBeDefined();
	});

	it('should fail if user is not an admin/owner of the organization', async () => {
		ctx.runQuery.mockResolvedValue({ role: 'member' });

		const args = { priceId: 'price_123' };
		await expect(createCheckoutSessionHandler(ctx, args)).rejects.toThrow('Unauthorized: Only organization admins can manage billing');
	});
});
