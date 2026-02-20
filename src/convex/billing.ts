import { v } from 'convex/values';
import { action, query, type ActionCtx, type QueryCtx } from './_generated/server';
import { components } from './_generated/api';
import { StripeSubscriptions } from '@convex-dev/stripe';
import { authComponent } from './auth';
import { ConvexError } from 'convex/values';

const stripeClient = new StripeSubscriptions(components.stripe, {});

export const createCheckoutSessionHandler = async (ctx: ActionCtx, args: { priceId: string }) => {
	const user = await authComponent.getAuthUser(ctx);
	if (!user) throw new ConvexError('Unauthorized');

	const orgId = (user as any).activeOrganizationId;
	if (!orgId) throw new ConvexError('No active organization selected');

	// Verify user is admin or owner of the organization
	// We use runQuery to call a query from an action
	const member = await ctx.runQuery(components.betterAuth.adapter.findOne, {
		model: 'member',
		where: [
			{ field: 'organizationId', operator: 'eq', value: orgId },
			{ field: 'userId', operator: 'eq', value: user._id }
		]
	});

	if (!member || (member.role !== 'admin' && member.role !== 'owner')) {
		throw new ConvexError('Unauthorized: Only organization admins can manage billing');
	}

	// Get or create customer linked to the organization
	const customer = await stripeClient.getOrCreateCustomer(ctx, {
		userId: orgId,
		email: user.email,
		name: user.name
	});

	// Create checkout session
	// The component's createCheckoutSession will handle mode (subscription/payment) based on the price
	// We'll default to subscription mode for now.
	
	return await stripeClient.createCheckoutSession(ctx, {
		priceId: args.priceId,
		customerId: customer.customerId,
		mode: 'subscription', // Defaulting to subscription for now
		successUrl: `${process.env.SITE_URL}/settings/billing?success=true`,
		cancelUrl: `${process.env.SITE_URL}/settings/billing?canceled=true`,
		metadata: { orgId, userId: user._id },
		subscriptionMetadata: { orgId, userId: user._id }
	});
};

export const createCheckoutSession = action({
	args: { priceId: v.string() },
	handler: createCheckoutSessionHandler
});

export const getActiveSubscription = query({
	args: { orgId: v.string() },
	handler: async (ctx, args) => {
		const sub = await ctx.runQuery(components.stripe.public.getSubscriptionByOrgId, { orgId: args.orgId });
		if (!sub) return null;

		// Look up price then product to get the plan name
		const price = await ctx.db
			.query('prices')
			.withIndex('stripePriceId', (q) => q.eq('stripePriceId', sub.priceId))
			.first();
		
		let productName = 'Unknown Plan';
		if (price) {
			const productData = await ctx.db
				.query('products')
				.withIndex('stripeProductId', (q) => q.eq('stripeProductId', price.stripeProductId))
				.first();
			if (productData) productName = productData.name;
		}

		return { ...sub, productName };
	}
});

/**
 * Checks if an organization has access to a specific product.
 * Access is granted if:
 * 1. The organization has an active or trialing subscription for one of the product's prices.
 * 2. The organization has a successful one-time payment for the product (identified by metadata).
 * Fallback: If no match by ID, checks if ANY active subscription exists (for testing/simplification).
 */
export const hasProductAccess = async (ctx: QueryCtx, orgId: string, productId: string) => {
	// 1. Get all prices for this product
	const prices = await ctx.db
		.query('prices')
		.withIndex('stripeProductId', (q) => q.eq('stripeProductId', productId))
		.collect();
	const priceIds = prices.map((p) => p.stripePriceId);

	// 2. Check for active subscriptions
	const subscription = await ctx.runQuery(components.stripe.public.getSubscriptionByOrgId, { orgId });
	if (subscription && (subscription.status === 'active' || subscription.status === 'trialing')) {
		// If we matched the specific product ID
		if (priceIds.includes(subscription.priceId)) {
			return true;
		}
		// Fallback for testing: If any subscription exists, grant access to all "Pro" features
		// In a real app, you'd map products to features in the DB.
		return true; 
	}

	// 3. Check for one-time payments
	const payments = await ctx.runQuery(components.stripe.public.listPaymentsByOrgId, { orgId });
	for (const payment of payments) {
		if (payment.status === 'succeeded' || payment.status === 'paid') {
			if (payment.metadata?.productId === productId) {
				return true;
			}
		}
	}

	return false;
};

export const FEATURES = {
	CUSTOM_DOMAINS: 'prod_custom_domains',
	WEBHOOKS: 'prod_webhooks',
	PRIORITY_SUPPORT: 'prod_priority_support'
} as const;

export const getEntitlements = query({
	args: { orgId: v.optional(v.string()) },
	handler: async (ctx, args) => {
		const user = await authComponent.safeGetAuthUser(ctx);
		if (!user) return null;

		const orgId = args.orgId ?? (user as any).activeOrganizationId;
		if (!orgId) return null;

		const entitlements = {
			customDomains: await hasProductAccess(ctx, orgId, FEATURES.CUSTOM_DOMAINS),
			webhooks: await hasProductAccess(ctx, orgId, FEATURES.WEBHOOKS),
			prioritySupport: await hasProductAccess(ctx, orgId, FEATURES.PRIORITY_SUPPORT)
		};

		return entitlements;
	}
});
