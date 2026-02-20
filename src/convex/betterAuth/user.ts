import { mutation, query, type QueryCtx } from './_generated/server';
import { v } from 'convex/values';
import { partial, withSystemFields } from 'convex-helpers/validators';
import schema from './schema';
import type { Id } from './_generated/dataModel';
import { paginationOptsValidator, type PaginationOptions } from 'convex/server';

/**
 * Get a user by ID without the need to pass an authorized user session. Use rarely. Prefer auth.api.getUser if possible.
 */
export const getUserById = query({
	args: {
		userId: v.string()
	},
	returns: v.any(),
	handler: async (ctx, args) => {
		return ctx.db.get(args.userId as Id<"user">);
	}
});

export const getUserByEmail = query({
	args: {
		email: v.string()
	},
	returns: v.union(
		v.null(),
		v.object(withSystemFields('user', schema.tables.user.validator.fields))
	),
	handler: async (ctx, args) => {
		return ctx.db
			.query('user')
			.withIndex('email_name', (q) => q.eq('email', args.email))
			.first();
	}
});

/**
 * Update a user's fields without the need to pass an authorized user session. Use rarely. Prefer auth.api.updateUser if possible.
 */
export const updateUser = mutation({
	args: {
		userId: v.id('user'),
		data: v.object(partial(schema.tables.user.validator.fields))
	},
	handler: async (ctx, args) => {
		return ctx.db.patch(args.userId, args.data);
	}
});

export const getUserDetailsInternal = query({
	args: { userId: v.string() },
	handler: async (ctx, args) => {
		const user = await ctx.db.get(args.userId as Id<'user'>);
		if (!user) return null;

		const [sessions, accounts, membership] = await Promise.all([
			ctx.db
				.query('session')
				.withIndex('userId', (q) => q.eq('userId', args.userId))
				.collect(),
			ctx.db
				.query('account')
				.withIndex('userId', (q) => q.eq('userId', args.userId))
				.collect(),
			ctx.db
				.query('member')
				.withIndex('userId', (q) => q.eq('userId', args.userId))
				.first()
		]);

		let organization = null;
		if (membership) {
			const org = await ctx.db.get(membership.organizationId as Id<'organization'>);
			if (org) {
				organization = {
					...org,
					id: org._id,
					role: membership.role
				};
			}
		}

		return {
			user,
			sessions,
			accounts,
			organization
		};
	}
});

export const listUsersHandler = async (
	ctx: QueryCtx,
	args: { limit: number }
) => {
	return await ctx.db.query('user').order('desc').take(args.limit);
};

export const listUsersInternal = query({
	args: {
		limit: v.number()
	},
	handler: async (ctx, args) => {
		return await ctx.db.query('user').order('desc').take(args.limit);
	}
});

export const listUsersPaginated = query({
	args: {
		paginationOpts: v.object({
			numItems: v.number(),
			cursor: v.union(v.string(), v.null())
		}),
		search: v.optional(v.string())
	},
	handler: async (ctx, args) => {
		const { numItems, cursor } = args.paginationOpts;
		
		let usersQuery = ctx.db.query('user').order('desc');

		if (cursor) {
			const cursorTime = Number(cursor);
			usersQuery = usersQuery.filter(q => q.lt(q.field('_creationTime'), cursorTime));
		}

		const users = await usersQuery.take(numItems + 1);
		const isDone = users.length <= numItems;
		const page = users.slice(0, numItems);
		const continueCursor = isDone ? '' : String(users[numItems]._creationTime);

		return {
			page,
			isDone,
			continueCursor
		};
	}
});

export const listUsers = query({
    args: {
        limit: v.number()
    },
    handler: listUsersHandler
});
