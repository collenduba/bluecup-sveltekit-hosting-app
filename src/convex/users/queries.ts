import { query, internalQuery, type QueryCtx } from '../_generated/server';
import { paginationOptsValidator, type PaginationOptions } from 'convex/server';
import { v } from 'convex/values';
import { authComponent, createAuth, isPlatformAdmin } from '../auth';
import { APIError } from 'better-auth/api';
import { components } from '../_generated/api';

/**
 * Check if a user with the given email exists. Works also in a non-authenticated context.
 */
export const isUserExisting = internalQuery({
	args: {
		email: v.string()
	},
	handler: async (ctx, args) => {
		const user = await ctx.runQuery(components.betterAuth.user.getUserByEmail, {
			email: args.email
		});
		return user !== null;
	}
});

/**
 * Return the currently authenticated user
 */
export const getActiveUser = query({
	args: {},
	handler: async (ctx) => {
		const user = await authComponent.safeGetAuthUser(ctx);
		if (!user) return null;
		return {
			...user,
			isAdmin: isPlatformAdmin(user)
		};
	}
});

export const listAccounts = query({
	args: {},
	handler: async (ctx) => {
		const user = await authComponent.safeGetAuthUser(ctx);
		if (!user) {
			return null;
		}

		try {
			const auth = createAuth(ctx);
			const accounts = await auth.api.listUserAccounts({
				headers: await authComponent.getHeaders(ctx)
			});
			return accounts;
		} catch (error) {
			if (error instanceof APIError) {
				if (error.statusCode === 401) {
					return [];
				}
			}
			throw error;
		}
	}
});

export const listApiKeysHandler = async (
	ctx: QueryCtx,
	args: { paginationOpts: PaginationOptions }
) => {
	const user = await authComponent.safeGetAuthUser(ctx);
	if (!user) {
		// Return empty pagination result if no user
		return {
			page: [],
			isDone: true,
			continueCursor: ''
			// splitCursor might be needed? Usually just these 3 for PaginationResult
		};
	}

	// BetterAuth listApiKeys tries to delete expired keys, which fails in a query.
	// We query the 'apikey' table directly instead.
	// Note: 'apikey' table definition is in betterAuth/schema.ts
	const apiKeys = await ctx.db
// eslint-disable-next-line @typescript-eslint/no-explicit-any
		.query('apikey' as any)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
		.withIndex('userId', (q: any) => q.eq('userId', user._id))
		.paginate(args.paginationOpts);

	return apiKeys;
};

export const listApiKeys = query({
	args: { paginationOpts: paginationOptsValidator },
	handler: listApiKeysHandler
});
