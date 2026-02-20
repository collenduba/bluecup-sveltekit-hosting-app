import { query, type QueryCtx } from '../_generated/server';

// better-auth
import { authComponent, createAuth } from '../auth';
import { v } from 'convex/values';

/**
 * Get all organizations for the current user
 */
export const listOrganizations = query({
	args: {},
	handler: async (ctx) => {
		const user = await authComponent.safeGetAuthUser(ctx);
		if (!user) {
			return [];
		}

		try {
			const auth = createAuth(ctx);
			return await auth.api.listOrganizations({
				headers: await authComponent.getHeaders(ctx)
			});
		} catch {
			return [];
		}
	}
});

export const getOrganizationRoleHandler = async (
	ctx: QueryCtx,
	args: { organizationId?: string }
) => {
	const { organizationId } = args;
	const user = await authComponent.safeGetAuthUser(ctx);
	if (!user) {
		return null;
	}

	// Optimization: Query database directly using index instead of using auth.api.listMembers
	// which fetches all members, or auth.api.getActiveMember.
	// This changes O(N) to O(1).

	let targetOrgId = organizationId;

	if (!targetOrgId) {
		// Fallback to active organization from user record
		// The user object from safeGetAuthUser should have activeOrganizationId
		// as per better-auth schema config.
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		targetOrgId = (user as any).activeOrganizationId;
	}

	if (!targetOrgId) {
		return null;
	}

	const member = await ctx.db
		.query('member')
		.withIndex('organizationId_userId', (q) =>
			q.eq('organizationId', targetOrgId!).eq('userId', user._id)
		)
		.unique();

	return member?.role || null;
};

/**
 * Gets the current user's role in the specified organization
 * If organizationId is not provided, it will use the user's active organization
 * @returns The user's role in the organization or null if not a member or if no active organization exists when organizationId is not provided
 */
export const getOrganizationRole = query({
	args: {
		organizationId: v.optional(v.string())
	},
	handler: getOrganizationRoleHandler
});

/**
 * Gets the active organization for the current user
 */
export const getActiveOrganization = query({
	args: {},
	handler: async (ctx) => {
		const user = await authComponent.safeGetAuthUser(ctx);
		if (!user) {
			return null;
		}

		try {
			const auth = createAuth(ctx);
			const org = await auth.api.getFullOrganization({
				headers: await authComponent.getHeaders(ctx)
			});

			if (!org) return null;

			let parsedMetadata = {};
			if (org.metadata) {
				try {
					parsedMetadata = JSON.parse(org.metadata);
				} catch (e) {
					console.error('Failed to parse org metadata in getActiveOrganization:', e);
				}
			}

			return {
				...org,
				...parsedMetadata
			};
		} catch {
			return null;
		}
	}
});

/**
 * Gets a specific organization by ID.
 * User must be a member of the organization.
 */
export const getOrganization = query({
	args: {
		organizationId: v.string()
	},
	handler: async (ctx, args) => {
		const user = await authComponent.safeGetAuthUser(ctx);
		if (!user) {
			return null;
		}

		try {
			const auth = createAuth(ctx);
			const org = await auth.api.getFullOrganization({
				query: {
					organizationId: args.organizationId
				},
				headers: await authComponent.getHeaders(ctx)
			});

			if (!org) return null;

			let parsedMetadata = {};
			if (org.metadata) {
				try {
					parsedMetadata = JSON.parse(org.metadata);
				} catch (e) {
					console.error('Failed to parse org metadata in getOrganization:', e);
				}
			}

			return {
				...org,
				...parsedMetadata
			};
		} catch {
			return null;
		}
	}
});

/**
 * Lists members of an organization.
 * User must be a member of the organization.
 */
export const listMembers = query({
	args: {
		organizationId: v.string(),
		limit: v.optional(v.number()),
		offset: v.optional(v.number())
	},
	handler: async (ctx, args) => {
		const user = await authComponent.safeGetAuthUser(ctx);
		if (!user) {
			return { members: [] };
		}

		try {
			const auth = createAuth(ctx);
			return await auth.api.listMembers({
				query: {
					organizationId: args.organizationId,
					limit: args.limit,
					offset: args.offset
				},
				headers: await authComponent.getHeaders(ctx)
			});
		} catch {
			return { members: [] };
		}
	}
});
