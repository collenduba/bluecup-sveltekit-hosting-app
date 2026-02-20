import { v } from 'convex/values';
import { mutation, query, type MutationCtx, type QueryCtx } from './_generated/server';
import { partial, withSystemFields } from 'convex-helpers/validators';
import schema from './schema';
import { type Id } from './_generated/dataModel';
import { ConvexError } from 'convex/values';
import { type PaginationOptions, paginationOptsValidator } from 'convex/server';
import { authComponent, isPlatformAdmin } from '../auth';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const deleteUserHandler = async (ctx: MutationCtx, args: any) => {
	// 1) Delete organization memberships where the user is NOT the owner.
	const memberships = await ctx.db
		.query('member')
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		.withIndex('userId', (q: any) => q.eq('userId', args._id))
		.collect();

	// 1 & 2) Parallelize membership deletions and organization cleanup.
	// For organizations where the user IS the owner, only delete the organization
	// if they are the sole member. Otherwise, throw an error.
	await Promise.all(
		memberships.map(async (membership) => {
			if (membership.role !== 'owner') {
				await ctx.db.delete(membership._id);
			} else {
				// Count members in this organization.
				const orgMembers = await ctx.db
					.query('member')
					// eslint-disable-next-line @typescript-eslint/no-explicit-any
					.withIndex('organizationId', (q: any) => q.eq('organizationId', membership.organizationId))
					.take(2);

				if (orgMembers.length > 1) {
					// User owns an org that has other members. Abort with a helpful error.
					throw new ConvexError(
						'Cannot delete user: You are the owner of an organization that has other members. Transfer ownership or remove other members first.'
					);
				}

				// Safe to delete: first delete the owner's membership, then the organization.
				await ctx.db.delete(membership._id);

				const orgId = membership.organizationId as Id<'organization'>;
				const org = await ctx.db.get(orgId);
				if (org) {
					if (org.logoId) {
						await ctx.storage.delete(org.logoId);
					}
					await ctx.db.delete(orgId);
				}
			}
		})
	);

	// 3) Delete invitations where the user is the invitee (by email).
	const invitations = await ctx.db
		.query('invitation')
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		.withIndex('email', (q: any) => q.eq('email', args.email))
		.collect();

	await Promise.all(invitations.map((invitation) => ctx.db.delete(invitation._id)));

	return null;
};

/**
 * Deletes all organization data associated with a user.
 * * Delete Organizations membership where the user role is not owner
 * * Delete Invitations where the user is the invitee
 * * Delete Organizations where the user is the owner and only member (If there are other members, throw error)
 */
export const deleteUser = mutation({
	args: v.object(withSystemFields('user', schema.tables.user.validator.fields)),
	returns: v.null(),
	handler: deleteUserHandler
});

/**
 * Sets the active organization for a user in a session.
 * If the user has no active organization, it will set the first organization they are a member of.
 */
export const setActiveOrganization = mutation({
	args: { userId: v.id('user'), sessionId: v.id('session') },
	returns: v.null(),
	handler: async (ctx, { userId, sessionId }) => {
		const user = await ctx.db.get(userId);
		if (!user) return null;

		// 2) Decide the activeOrgId: prefer the user's current one; otherwise first membership.
		let activeOrgId = user.activeOrganizationId;

		if (!activeOrgId) {
			const membership = await ctx.db
				.query('member')
				.withIndex('userId', (q) => q.eq('userId', userId))
				.first(); // Note: no guaranteed ordering; see note below.
			if (!membership) return null;
			activeOrgId = membership.organizationId;
		}

		// 3) Only patch the session if needed and if the session belongs to this user.
		const session = await ctx.db.get(sessionId);
		if (!session || session.userId !== userId) return null;

		if (session.activeOrganizationId !== activeOrgId) {
			await ctx.db.patch(sessionId, { activeOrganizationId: activeOrgId });
		}

		return null;
	}
});

/**
 * Dedicated updateOrganization mutation as auth.api.updateOrganization needs an authenticated user.
 */
export const updateOrganization = mutation({
	args: {
		organizationId: v.id('organization'),
		data: v.object(partial(schema.tables.organization.validator.fields))
	},
	handler: async (ctx, { organizationId, data }) => {
		const user = await authComponent.getAuthUser(ctx);
		if (!user) {
			throw new ConvexError('Unauthorized');
		}

		const membership = await ctx.db
			.query('member')
			.withIndex('organizationId_userId', (q) =>
				q.eq('organizationId', organizationId).eq('userId', user._id)
			)
			.first();

		if (!membership) {
			throw new ConvexError('Unauthorized');
		}

		if (membership.role !== 'owner' && membership.role !== 'admin') {
			throw new ConvexError('You do not have permission to update this organization');
		}

		await ctx.db.patch(organizationId, data);
		return null;
	}
});

export const listOrganizationsInternal = query({
	args: {
		limit: v.number()
	},
	handler: async (ctx, args) => {
		return await ctx.db.query('organization').order('desc').take(args.limit);
	}
});

export const listOrganizationsPaginated = query({
	args: {
		paginationOpts: v.object({
			numItems: v.number(),
			cursor: v.union(v.string(), v.null())
		}),
		search: v.optional(v.string())
	},
	handler: async (ctx, args) => {
		const { numItems, cursor } = args.paginationOpts;
		
		let orgsQuery = ctx.db.query('organization').order('desc');

		if (cursor) {
			const cursorTime = Number(cursor);
			orgsQuery = orgsQuery.filter(q => q.lt(q.field('_creationTime'), cursorTime));
		}

		const orgs = await orgsQuery.take(numItems + 1);
		const isDone = orgs.length <= numItems;
		const page = orgs.slice(0, numItems);
		const continueCursor = isDone ? '' : String(orgs[numItems]._creationTime);

		return {
			page,
			isDone,
			continueCursor
		};
	}
});

export const getDashboardStatsInternal = query({
	args: {},
	handler: async (ctx) => {
		const [organizations, users, members] = await Promise.all([
			ctx.db.query('organization').collect(),
			ctx.db.query('user').collect(),
			ctx.db.query('member').collect()
		]);

		const totalOrganizations = organizations.length;
		const totalUsers = users.length;
		const totalMembers = members.length;

		// Get recently created organizations (last 5) with member counts
		const recentOrganizations = organizations
			.sort((a, b) => b.createdAt - a.createdAt)
			.slice(0, 5)
			.map((org) => {
				const orgMembers = members.filter((m) => m.organizationId === org._id);
				let parsedMetadata = {};
				if (org.metadata) {
					try {
						parsedMetadata = JSON.parse(org.metadata);
					} catch (e) {
						console.error('Failed to parse org metadata in stats:', e);
					}
				}
				return {
					...org,
					...parsedMetadata,
					memberCount: orgMembers.length
				};
			});

		return {
			totalOrganizations,
			totalUsers,
			totalMembers,
			recentOrganizations
		};
	}
});

export const listOrganizations = query({
	args: {
		limit: v.number()
	},
	handler: async (ctx, args) => {
		const user = await authComponent.getAuthUser(ctx);
		if (!user) {
			throw new ConvexError('Unauthorized');
		}
		return await ctx.db.query('organization').order('desc').take(args.limit);
	}
});

// Extracted handler for testing and performance optimization
export const listMembersHandler = async (
	ctx: QueryCtx,
	args: { organizationId: string; limit: number }
) => {
	// Return all members for this org.
	// We need to join with user data to make it useful.

	const members = await ctx.db
		.query('member')
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		.withIndex('organizationId', (q: any) => q.eq('organizationId', args.organizationId))
		.take(args.limit);

	// Manually join with user table
	const membersWithUser = await Promise.all(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		members.map(async (m: any) => {
			const user = await ctx.db.get(m.userId as Id<'user'>);
			return {
				...m,
				user
			};
		})
	);

	return membersWithUser;
};

export const listMembersInternal = query({
	args: {
		organizationId: v.string(),
		limit: v.number()
	},
	handler: listMembersHandler
});

export const listMembers = query({
	args: {
		organizationId: v.string(),
		limit: v.number()
	},
	handler: async (ctx, args) => {
		const user = await authComponent.getAuthUser(ctx);
		if (!user) {
			throw new ConvexError('Unauthorized');
		}
		return await listMembersHandler(ctx, args);
	}
});

export const getOrganizationByIdInternal = query({
	args: {
		organizationId: v.string()
	},
	returns: v.any(),
	handler: async (ctx, args) => {
		return ctx.db.get(args.organizationId as Id<'organization'>);
	}
});

export const getOrganizationById = query({
	args: {
		organizationId: v.string()
	},
	returns: v.any(),
	handler: async (ctx, args) => {
		const user = await authComponent.getAuthUser(ctx);
		if (!user) {
			throw new ConvexError('Unauthorized');
		}
		return ctx.db.get(args.organizationId as Id<'organization'>);
	}
});


