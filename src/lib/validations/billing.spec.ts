import { describe, it, expect } from 'vitest';
import {
	checkoutSessionSchema,
	updateSubscriptionSchema,
	billingPortalSchema
} from './billing';

describe('Billing Validation', () => {
	describe('checkoutSessionSchema', () => {
		it('should accept valid Stripe price ID', () => {
			const result = checkoutSessionSchema.safeParse({
				priceId: 'price_1ABC123xyz'
			});
			expect(result.success).toBe(true);
		});

		it('should accept price ID with numbers', () => {
			const result = checkoutSessionSchema.safeParse({
				priceId: 'price_1234567890'
			});
			expect(result.success).toBe(true);
		});

		it('should reject invalid price ID format', () => {
			const result = checkoutSessionSchema.safeParse({
				priceId: 'invalid_price_id'
			});
			expect(result.success).toBe(false);
		});

		it('should reject price ID without prefix', () => {
			const result = checkoutSessionSchema.safeParse({
				priceId: '1ABC123xyz'
			});
			expect(result.success).toBe(false);
		});

		it('should reject empty price ID', () => {
			const result = checkoutSessionSchema.safeParse({
				priceId: ''
			});
			expect(result.success).toBe(false);
		});
	});

	describe('updateSubscriptionSchema', () => {
		it('should accept valid subscription update data', () => {
			const result = updateSubscriptionSchema.safeParse({
				subscriptionId: 'sub_1ABC123xyz',
				plan: 'month'
			});
			expect(result.success).toBe(true);
		});

		it('should accept year plan', () => {
			const result = updateSubscriptionSchema.safeParse({
				subscriptionId: 'sub_1ABC123xyz',
				plan: 'year'
			});
			expect(result.success).toBe(true);
		});

		it('should accept one_time plan', () => {
			const result = updateSubscriptionSchema.safeParse({
				subscriptionId: 'sub_1ABC123xyz',
				plan: 'one_time'
			});
			expect(result.success).toBe(true);
		});

		it('should reject invalid subscription ID format', () => {
			const result = updateSubscriptionSchema.safeParse({
				subscriptionId: 'invalid_sub_id',
				plan: 'month'
			});
			expect(result.success).toBe(false);
		});

		it('should reject invalid plan', () => {
			const result = updateSubscriptionSchema.safeParse({
				subscriptionId: 'sub_1ABC123xyz',
				plan: 'weekly'
			});
			expect(result.success).toBe(false);
		});

		it('should reject missing subscription ID', () => {
			const result = updateSubscriptionSchema.safeParse({
				plan: 'month'
			});
			expect(result.success).toBe(false);
		});

		it('should reject missing plan', () => {
			const result = updateSubscriptionSchema.safeParse({
				subscriptionId: 'sub_1ABC123xyz'
			});
			expect(result.success).toBe(false);
		});
	});

	describe('billingPortalSchema', () => {
		it('should accept valid return URL', () => {
			const result = billingPortalSchema.safeParse({
				returnUrl: 'https://example.com/billing'
			});
			expect(result.success).toBe(true);
		});

		it('should accept missing return URL (optional)', () => {
			const result = billingPortalSchema.safeParse({});
			expect(result.success).toBe(true);
		});

		it('should reject invalid URL', () => {
			const result = billingPortalSchema.safeParse({
				returnUrl: 'not-a-url'
			});
			expect(result.success).toBe(false);
		});

		it('should reject relative URL', () => {
			const result = billingPortalSchema.safeParse({
				returnUrl: '/billing'
			});
			expect(result.success).toBe(false);
		});
	});
});
