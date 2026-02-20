import { v } from 'convex/values';
import { mutation } from './_generated/server';
import { authComponent } from './auth';
import { ConvexError } from 'convex/values';
import { hasProductAccess, FEATURES } from './billing';

export const updateWebhookUrlHandler = async (ctx: any, args: { url: string }) => {
	const user = await authComponent.safeGetAuthUser(ctx);
	if (!user) throw new ConvexError('Unauthorized');

	const orgId = (user as any).activeOrganizationId;
	if (!orgId) throw new ConvexError('No active organization');

	// Check entitlement
	const hasAccess = await hasProductAccess(ctx, orgId, FEATURES.WEBHOOKS);
	if (!hasAccess) {
		throw new ConvexError('This feature requires the Webhooks product.');
	}

	// In a real app, we'd save this to an 'organizations' metadata or a 'webhooks' table.
	// For now, we'll just log it to prove the check works.
	console.log(`[Webhooks] Updated URL to ${args.url} for org ${orgId}`);

	return { success: true };
};

export const updateWebhookUrl = mutation({
	args: { url: v.string() },
	handler: updateWebhookUrlHandler
});
