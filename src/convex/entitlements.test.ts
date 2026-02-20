import { describe, it, expect, vi, beforeEach } from 'vitest';
import { hasProductAccess } from './billing';
import { updateWebhookUrlHandler } from './features';
import { components } from './_generated/api';

// Mock auth
vi.mock('./auth', () => ({
	authComponent: {
		safeGetAuthUser: vi.fn().mockResolvedValue({
			_id: 'user:123',
			activeOrganizationId: 'org:123'
		})
	}
}));

// Mock generated API components
vi.mock('./_generated/api', () => ({
	components: {
		stripe: {
			public: {
				getSubscriptionByOrgId: 'getSubscriptionByOrgId',
				listPaymentsByOrgId: 'listPaymentsByOrgId'
			}
		}
	}
}));

describe('Entitlement Checks', () => {
	let ctx: any;

	beforeEach(() => {
		const mockQuery = {
			withIndex: vi.fn().mockReturnThis(),
			collect: vi.fn().mockResolvedValue([
				{ stripePriceId: 'price_sub_123' },
				{ stripePriceId: 'price_one_time_456' }
			])
		};
		ctx = {
			db: {
				query: vi.fn().mockReturnValue(mockQuery)
			},
			runQuery: vi.fn()
		};
	});

	it('should grant access if organization has an active subscription for the product', async () => {
		ctx.runQuery.mockImplementation((fn: any, args: any) => {
			if (fn === components.stripe.public.getSubscriptionByOrgId) {
				return {
					status: 'active',
					priceId: 'price_sub_123'
				};
			}
			if (fn === components.stripe.public.listPaymentsByOrgId) {
				return [];
			}
			return null;
		});

		const result = await hasProductAccess(ctx, 'org:123', 'prod_123');
		expect(result).toBe(true);
	});

	it('should grant access if organization has a successful one-time payment for the product', async () => {
		ctx.runQuery.mockImplementation((fn: any, args: any) => {
			if (fn === components.stripe.public.getSubscriptionByOrgId) {
				return null;
			}
			if (fn === components.stripe.public.listPaymentsByOrgId) {
				return [
					{
						status: 'succeeded',
						metadata: { productId: 'prod_123' }
					}
				];
			}
			return null;
		});

		const result = await hasProductAccess(ctx, 'org:123', 'prod_123');
		expect(result).toBe(true);
	});

	it('should deny access if no active subscription or payment is found', async () => {
		ctx.runQuery.mockImplementation((fn: any) => {
			if (fn === components.stripe.public.getSubscriptionByOrgId) return null;
			if (fn === components.stripe.public.listPaymentsByOrgId) return [];
			return null;
		});

		const result = await hasProductAccess(ctx, 'org:123', 'prod_123');
		expect(result).toBe(false);
	});

	it('should deny access if subscription is past_due or canceled', async () => {
		ctx.runQuery.mockImplementation((fn: any, args: any) => {
			if (fn === components.stripe.public.getSubscriptionByOrgId) {
				return {
					status: 'canceled',
					priceId: 'price_sub_123'
				};
			}
			if (fn === components.stripe.public.listPaymentsByOrgId) return [];
			return null;
		});

		const result = await hasProductAccess(ctx, 'org:123', 'prod_123');
		expect(result).toBe(false);
	});

	describe('Secured Mutations', () => {
		it('should fail updateWebhookUrl if user has no webhook entitlement', async () => {
			ctx.runQuery.mockResolvedValue([]); // No subscriptions or payments
			
			// Mocking ctx.db for the prices check inside hasProductAccess
			ctx.db.query.mockReturnValue({
				withIndex: vi.fn().mockReturnThis(),
				collect: vi.fn().mockResolvedValue([])
			});

			await expect(updateWebhookUrlHandler(ctx, { url: 'https://example.com' }))
				.rejects.toThrow('This feature requires the Webhooks product.');
		});

		it('should succeed updateWebhookUrl if user has webhook entitlement', async () => {
			// Mock prices
			ctx.db.query.mockReturnValue({
				withIndex: vi.fn().mockReturnThis(),
				collect: vi.fn().mockResolvedValue([{ stripePriceId: 'price_webhook' }])
			});

			// Mock subscription
			ctx.runQuery.mockImplementation((fn: any) => {
				if (fn === components.stripe.public.getSubscriptionByOrgId) {
					return { status: 'active', priceId: 'price_webhook' };
				}
				return [];
			});

			const result = await updateWebhookUrlHandler(ctx, { url: 'https://example.com' });
			expect(result.success).toBe(true);
		});
	});
});
