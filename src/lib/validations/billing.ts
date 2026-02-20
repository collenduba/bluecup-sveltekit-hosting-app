/**
 * Billing Operations Validation Schemas
 * 
 * Validation for Stripe checkout, subscriptions, and payment operations.
 */

import { z } from 'zod';

/**
 * Stripe price ID pattern
 * Format: price_1ABC123...
 */
const STRIPE_PRICE_ID_PATTERN = /^price_[a-zA-Z0-9]+$/;

/**
 * Stripe subscription ID pattern
 * Format: sub_1ABC123...
 */
const STRIPE_SUBSCRIPTION_ID_PATTERN = /^sub_[a-zA-Z0-9]+$/;

/**
 * Valid billing intervals
 */
const BILLING_INTERVALS = ['month', 'year', 'one_time'] as const;

/**
 * Schema for creating a checkout session
 */
export const checkoutSessionSchema = z.object({
	priceId: z
		.string()
		.regex(STRIPE_PRICE_ID_PATTERN, 'Invalid Stripe price ID format')
});

/**
 * Schema for updating a subscription
 */
export const updateSubscriptionSchema = z.object({
	subscriptionId: z
		.string()
		.regex(STRIPE_SUBSCRIPTION_ID_PATTERN, 'Invalid Stripe subscription ID format'),
	plan: z.enum(BILLING_INTERVALS)
});

/**
 * Schema for creating a billing portal session
 */
export const billingPortalSchema = z.object({
	returnUrl: z
		.string()
		.url('Invalid return URL')
		.optional()
});

// Type exports
export type CheckoutSessionInput = z.infer<typeof checkoutSessionSchema>;
export type UpdateSubscriptionInput = z.infer<typeof updateSubscriptionSchema>;
export type BillingPortalInput = z.infer<typeof billingPortalSchema>;
