/* eslint-disable @typescript-eslint/no-explicit-any */
import { v } from 'convex/values';
import { action, internalMutation, mutation, query, type QueryCtx, type MutationCtx } from './_generated/server';
import { paginationOptsValidator, type PaginationOptions } from 'convex/server';
import { authComponent, isPlatformAdmin, createAuth } from './auth';
import { ConvexError } from 'convex/values';
import { components, internal } from './_generated/api';
import { type Id } from './_generated/dataModel';
import { createOrganizationModel, updateOrganizationProfileModel } from './model/organizations';
import { type AdminPermission, ADMIN_PERMISSIONS } from './schema';
import Stripe from 'stripe';

/**
 * Checks if the current user is a platform admin.
 * Uses the ADMIN_EMAILS environment variable.
 */
export const checkAdminAccess = async (ctx: QueryCtx | MutationCtx) => {
	const user = await authComponent.safeGetAuthUser(ctx);

	if (!user) {
		console.error('[RBAC] Admin access denied: No authenticated session found');
		throw new ConvexError('Unauthorized: No session found');
	}

	const isAdmin = isPlatformAdmin(user);

	if (!isAdmin) {
		console.warn(
			`[RBAC] Unauthorized admin access attempt by user ${user._id} (${user.email || 'no email'}). ` +
				`Role: ${(user as any).role || 'none'}.`
		);
		throw new ConvexError('Unauthorized: User is not an admin');
	}

	return user;
};

/**
 * Checks if a user is a "Super Admin" (full platform control).
 * Super admins are defined via email in ADMIN_EMAILS or have a 'user.role === admin'.
 */
export const isSuperAdmin = (user: any) => {
	if (!user || !user.email) return false;

	const adminEmailsRaw = process.env.ADMIN_EMAILS;
	const adminEmails = adminEmailsRaw?.split(',').map((email) => email.trim().toLowerCase()) || [];
	const userEmail = user.email.toLowerCase();

	return adminEmails.includes(userEmail) || user.role === 'admin';
};

/**
 * Checks if a user has a specific administrative permission.
 * Super admins have all permissions.
 */
export const hasAdminPermission = async (ctx: QueryCtx | MutationCtx, permission: AdminPermission) => {
	const user = await checkAdminAccess(ctx);

	// Super admins have all permissions
	if (isSuperAdmin(user)) return true;

	// Check assigned granular roles
	const userRoles = await ctx.db
		.query('admin_user_roles')
		.withIndex('userId', (q) => q.eq('userId', user._id))
		.collect();

	if (userRoles.length === 0) return false;

	// Check if any assigned role has the required permission
	for (const userRole of userRoles) {
		const role = await ctx.db.get(userRole.roleId);
		if (role && role.permissions.includes(permission)) {
			return true;
		}
	}

	return false;
};

/**
 * Asserts that a user has a specific administrative permission.
 * Throws a ConvexError if they don't.
 */
export const requireAdminPermission = async (ctx: QueryCtx | MutationCtx, permission: AdminPermission) => {
	const hasPerm = await hasAdminPermission(ctx, permission);
	if (!hasPerm) {
		throw new ConvexError(`Unauthorized: Missing required permission '${permission}'`);
	}
};

/**
 * Returns all administrative permissions for the current user.
 * Super admins get all permissions.
 */
export const getMyAdminPermissions = query({
	args: {},
	handler: async (ctx) => {
		const user = await authComponent.safeGetAuthUser(ctx);
		if (!user || !isPlatformAdmin(user)) return { permissions: [], isSuperAdmin: false };

		if (isSuperAdmin(user)) {
			return {
				permissions: Object.values(ADMIN_PERMISSIONS),
				isSuperAdmin: true
			};
		}

		const userRoles = await ctx.db
			.query('admin_user_roles')
			.withIndex('userId', (q) => q.eq('userId', user._id))
			.collect();

		const permissionSet = new Set<string>();
		for (const userRole of userRoles) {
			const role = await ctx.db.get(userRole.roleId);
			if (role) {
				role.permissions.forEach((p) => permissionSet.add(p));
			}
		}

		return {
			permissions: Array.from(permissionSet),
			isSuperAdmin: false
		};
	}
});

export const listUsers = query({
	args: {
		paginationOpts: paginationOptsValidator,
		search: v.optional(v.string()),
		sortField: v.optional(v.string()),
		sortDirection: v.optional(v.union(v.literal('asc'), v.literal('desc'), v.null()))
	},
	handler: async (ctx, args) => {
		const user = await checkAdminAccess(ctx);
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.USERS);
		console.log(`[Admin] listUsers called by ${user.email}`, args);

		// Component storage is isolated, we must use component queries
		const users = await ctx.runQuery(components.betterAuth.user.listUsersPaginated, {
			paginationOpts: args.paginationOpts,
			search: args.search
		});

		const enrichedUsers = users.page.map((u: any) => ({
			...u,
			isPlatformOperator: isPlatformAdmin(u)
		}));

		return {
			...users,
			page: enrichedUsers
		};
	}
});

export const getDebugStats = query({
	args: {},
	handler: async (ctx) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.MONITORING);
		return { note: 'Debug stats disabled for component isolation' };
	}
});

export const listOrganizations = query({
	args: {
		paginationOpts: paginationOptsValidator,
		search: v.optional(v.string()),
		sortField: v.optional(v.string()),
		sortDirection: v.optional(v.union(v.literal('asc'), v.literal('desc'), v.null()))
	},
	handler: async (ctx, args) => {
		const user = await checkAdminAccess(ctx);
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.ORGANIZATIONS);
		console.log(`[Admin] listOrganizations called by ${user.email}`, args);

		const result = await ctx.runQuery(components.betterAuth.organization.listOrganizationsPaginated, {
			paginationOpts: args.paginationOpts,
			search: args.search
		});

		const enrichedPage = result.page.map((org: any) => {
			let parsedMetadata = {};
			if (org.metadata) {
				try {
					parsedMetadata = JSON.parse(org.metadata);
				} catch (e) {
					console.error('Failed to parse org metadata in list:', e);
				}
			}
			return {
				...org,
				...parsedMetadata // Flatten metadata for easier frontend access
			};
		});

		return {
			...result,
			page: enrichedPage
		};
	}
});

export const getDashboardData = query({
	args: {},
	handler: async (ctx) => {
		await checkAdminAccess(ctx); // Base dashboard needs at least admin access

		const stats = await ctx.runQuery(components.betterAuth.organization.getDashboardStatsInternal, {});

		return {
			...stats,
			// Placeholders for data we don't have yet
			totalRevenue: 0,
			revenueChange: 0,
			tenantsChange: 5.2, // Mocked trend
			systemUptime: 99.98
		};
	}
});

export const listOrganizationMembers = query({
	args: {
		organizationId: v.string(),
		paginationOpts: paginationOptsValidator,
		search: v.optional(v.string()),
		sortField: v.optional(v.string()),
		sortDirection: v.optional(v.union(v.literal('asc'), v.literal('desc'), v.null()))
	},
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.ORGANIZATIONS);
		const members = await ctx.runQuery(components.betterAuth.organization.listMembersInternal, {
			organizationId: args.organizationId,
			limit: args.paginationOpts.numItems
		});

		return {
			page: members,
			isDone: true,
			continueCursor: ''
		};
	}
});

export const getUserDetails = query({
	args: { userId: v.string() },
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.USERS);
		const result = await ctx.runQuery(components.betterAuth.user.getUserDetailsInternal, {
			userId: args.userId
		});

		if (!result) return null;

		return {
			...result,
			isPlatformOperator: isPlatformAdmin(result.user)
		};
	}
});

export const getOrganization = query({
	args: { organizationId: v.string() },
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.ORGANIZATIONS);
		const org = await ctx.runQuery(components.betterAuth.organization.getOrganizationByIdInternal, {
			organizationId: args.organizationId
		});

		if (!org) return null;

		let parsedMetadata = {};
		if (org.metadata) {
			try {
				parsedMetadata = JSON.parse(org.metadata);
			} catch (e) {
				console.error('Failed to parse org metadata in details:', e);
			}
		}

		return {
			...org,
			...parsedMetadata
		};
	}
});

export const deleteUserHandler = async (ctx: MutationCtx, args: { userId: Id<'user'> }) => {
	await requireAdminPermission(ctx, ADMIN_PERMISSIONS.USERS);
	const auth = createAuth(ctx);
	
	const user = await ctx.db.get(args.userId);
	if (!user) return;

	// 1. Delete user image from storage to prevent resource leaks
	if (user.imageId) {
		await ctx.storage.delete(user.imageId as Id<'_storage'>);
	}

	// 2. Use Better Auth API to delete the user.
	// This will automatically cleanup sessions, accounts, and other component-managed data.
	try {
		await (auth.api as any).admin.removeUser({
			body: {
				userId: args.userId
			},
			headers: await authComponent.getHeaders(ctx)
		});
	} catch (e) {
		console.error('Failed to delete user via Better Auth:', e);
		// Fallback to manual delete if API fails
		await ctx.db.delete(args.userId);
	}
};

export const deleteUser = mutation({
	args: { userId: v.id('user') },
	handler: deleteUserHandler
});

export const updateUser = mutation({
	args: {
		userId: v.id('user'),
		name: v.optional(v.string()),
		email: v.optional(v.string()),
		role: v.optional(v.union(v.null(), v.string()))
	},
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.USERS);
		const auth = createAuth(ctx);
		const { userId, ...updates } = args;

		if (updates.role !== undefined) {
			await (auth.api as any).admin.setRole({
				body: {
					userId,
					role: updates.role || 'user'
				},
				headers: await authComponent.getHeaders(ctx)
			});
		}
		
		// For name/email we might still need to patch or use other API
		// But Better Auth's updateUser is for self.
		// For now let's just handle role as it's common for admin.
	}
});

export const revokeUserSession = mutation({
	args: { sessionId: v.id('session') },
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.USERS);
		await ctx.db.delete(args.sessionId);
	}
});

export const deleteOrganization = mutation({
	args: { organizationId: v.id('organization') },
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.ORGANIZATIONS);
		const auth = createAuth(ctx);
		
		const org: any = await ctx.db.get(args.organizationId);
		if (!org) return;

		// Cleanup organization logo from storage if it exists
		if (org.logoId) {
			await ctx.storage.delete(org.logoId as Id<'_storage'>);
		}

		// Use Better Auth API to delete the organization.
		// This will automatically cleanup members, invitations, and sessions.
		try {
			await auth.api.deleteOrganization({
				body: {
					organizationId: args.organizationId
				},
				headers: await authComponent.getHeaders(ctx)
			});
		} catch (e) {
			console.error('Failed to delete organization via Better Auth:', e);
			// Fallback to manual delete if API fails, though API is preferred
			await ctx.db.delete(args.organizationId);
		}
	}
});

export const listOrganizationRolesHandler = async (
	ctx: QueryCtx,
	args: { organizationId: string; paginationOpts: PaginationOptions }
) => {
	await requireAdminPermission(ctx, ADMIN_PERMISSIONS.ORGANIZATIONS);
	return await ctx.db
		.query('organizationRole')
		.withIndex('organizationId', (q) => q.eq('organizationId', args.organizationId))
		.paginate(args.paginationOpts);
};

export const listOrganizationRoles = query({
	args: {
		organizationId: v.string(),
		paginationOpts: paginationOptsValidator
	},
	handler: listOrganizationRolesHandler
});

export const createOrganizationRole = mutation({
	args: {
		organizationId: v.string(),
		role: v.string(),
		permissions: v.record(v.string(), v.array(v.string()))
	},
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.ORGANIZATIONS);
		const auth = createAuth(ctx);

		await (auth.api as any).organization.createRole({
			body: {
				organizationId: args.organizationId,
				role: args.role,
				permissions: args.permissions
			},
			headers: await authComponent.getHeaders(ctx)
		});
	}
});

export const updateMemberRole = mutation({
	args: {
		memberId: v.id('member'),
		role: v.string()
	},
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.ORGANIZATIONS);
		const auth = createAuth(ctx);

		const member = await ctx.db.get(args.memberId);
		if (!member) throw new ConvexError('Member not found');

		await auth.api.updateMemberRole({
			body: {
				memberId: args.memberId,
				role: args.role,
				organizationId: member.organizationId
			},
			headers: await authComponent.getHeaders(ctx)
		});
	}
});

export const createOrganization = mutation({
	args: {
		name: v.string(),
		slug: v.string(),
		userId: v.optional(v.id('user'))
	},
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.ORGANIZATIONS);
		const user = await checkAdminAccess(ctx);
		const ownerId = args.userId ?? user._id;

		return await createOrganizationModel(ctx, {
			userId: ownerId,
			name: args.name,
			slug: args.slug,
			skipActiveOrganization: true
		});
	}
});

export const updateOrganization = mutation({
	args: {
		organizationId: v.id('organization'),
		name: v.optional(v.string()),
		slug: v.optional(v.string())
	},
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.ORGANIZATIONS);

		if (args.name || args.slug) {
			await updateOrganizationProfileModel(ctx, {
				organizationId: args.organizationId,
				name: args.name,
				slug: args.slug
			});
		}
	}
});

export const listOrganizationInvitations = query({
	args: {
		organizationId: v.string(),
		paginationOpts: paginationOptsValidator
	},
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.ORGANIZATIONS);
		return await ctx.db
			.query('invitation')
			.withIndex('organizationId', (q) => q.eq('organizationId', args.organizationId))
			.paginate(args.paginationOpts);
	}
});

export const revokeInvitation = mutation({
	args: {
		invitationId: v.id('invitation')
	},
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.ORGANIZATIONS);
		await ctx.db.delete(args.invitationId);
	}
});

export const removeMember = mutation({
	args: {
		memberId: v.id('member')
	},
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.ORGANIZATIONS);
		await ctx.db.delete(args.memberId);
	}
});

// Admin Roles CRUD
export const listRoles = query({
	args: {},
	handler: async (ctx) => {
		const user = await checkAdminAccess(ctx);
		if (!isSuperAdmin(user)) {
			throw new ConvexError('Unauthorized: Only Super Admins can manage roles');
		}
		return await ctx.db.query('admin_roles').collect();
	}
});

export const getRole = query({
	args: { id: v.id('admin_roles') },
	handler: async (ctx, args) => {
		const user = await checkAdminAccess(ctx);
		if (!isSuperAdmin(user)) {
			throw new ConvexError('Unauthorized: Only Super Admins can manage roles');
		}
		return await ctx.db.get(args.id);
	}
});

export const createRole = mutation({
	args: {
		name: v.string(),
		description: v.optional(v.string()),
		permissions: v.array(v.string())
	},
	handler: async (ctx, args) => {
		const user = await checkAdminAccess(ctx);
		if (!isSuperAdmin(user)) {
			throw new ConvexError('Unauthorized: Only Super Admins can manage roles');
		}
		return await ctx.db.insert('admin_roles', {
			...args,
			createdAt: Date.now(),
			updatedAt: Date.now()
		});
	}
});

export const updateRole = mutation({
	args: {
		id: v.id('admin_roles'),
		name: v.optional(v.string()),
		description: v.optional(v.string()),
		permissions: v.optional(v.array(v.string()))
	},
	handler: async (ctx, args) => {
		const user = await checkAdminAccess(ctx);
		if (!isSuperAdmin(user)) {
			throw new ConvexError('Unauthorized: Only Super Admins can manage roles');
		}
		const { id, ...updates } = args;
		await ctx.db.patch(id, {
			...updates,
			updatedAt: Date.now()
		});
	}
});

export const deleteRole = mutation({
	args: { id: v.id('admin_roles') },
	handler: async (ctx, args) => {
		const user = await checkAdminAccess(ctx);
		if (!isSuperAdmin(user)) {
			throw new ConvexError('Unauthorized: Only Super Admins can manage roles');
		}

		const role = await ctx.db.get(args.id);
		if (!role) {
			throw new ConvexError('Role not found');
		}

		// Check if any user is assigned to this role
		const assignment = await ctx.db
			.query('admin_user_roles')
			.withIndex('roleId', (q) => q.eq('roleId', args.id))
			.first();

		if (assignment) {
			throw new ConvexError('Cannot delete role: It is currently assigned to one or more users');
		}

		await ctx.db.delete(args.id);
	}
});

export const duplicateRole = mutation({
	args: { id: v.id('admin_roles') },
	handler: async (ctx, args) => {
		const user = await checkAdminAccess(ctx);
		if (!isSuperAdmin(user)) {
			throw new ConvexError('Unauthorized: Only Super Admins can manage roles');
		}

		const role = await ctx.db.get(args.id);
		if (!role) {
			throw new ConvexError('Role not found');
		}

		return await ctx.db.insert('admin_roles', {
			name: `${role.name} (Copy)`,
			description: role.description,
			permissions: role.permissions,
			createdAt: Date.now(),
			updatedAt: Date.now()
		});
	}
});

// Billing Management
export const createProductHandler = async (ctx: any, args: {
	name: string;
	description?: string;
	price: number;
	interval: 'month' | 'year' | 'one_time';
	currency?: string;
}) => {
	await requireAdminPermission(ctx, ADMIN_PERMISSIONS.BILLING);

	const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
	if (!stripeSecretKey) {
		throw new ConvexError('STRIPE_SECRET_KEY is not set');
	}

	const stripe = new Stripe(stripeSecretKey);

	// 1. Create product in Stripe
	const stripeProduct = await stripe.products.create({
		name: args.name,
		description: args.description
	});

	// 2. Create price in Stripe
	const priceData: Stripe.PriceCreateParams = {
		product: stripeProduct.id,
		unit_amount: args.price,
		currency: args.currency || 'usd'
	};

	if (args.interval !== 'one_time') {
		priceData.recurring = {
			interval: args.interval
		};
	}

	const stripePrice = await stripe.prices.create(priceData);

	// 3. Save to Convex via internal mutation
	await ctx.runMutation(internal.admin.saveProductInternal, {
		stripeProductId: stripeProduct.id,
		stripePriceId: stripePrice.id,
		name: args.name,
		description: args.description,
		price: args.price,
		interval: args.interval === 'one_time' ? undefined : (args.interval as any),
		currency: args.currency || 'usd',
		type: args.interval === 'one_time' ? 'one_time' : 'recurring'
	});

	return { productId: stripeProduct.id, priceId: stripePrice.id };
};

export const createProduct = action({
	args: {
		name: v.string(),
		description: v.optional(v.string()),
		price: v.number(), // in cents
		interval: v.union(v.literal('month'), v.literal('year'), v.literal('one_time')),
		currency: v.optional(v.string())
	},
	handler: createProductHandler
});

export const saveProductInternal = internalMutation({
	args: {
		stripeProductId: v.string(),
		stripePriceId: v.string(),
		name: v.string(),
		description: v.optional(v.string()),
		price: v.number(),
		interval: v.optional(v.union(v.literal('month'), v.literal('year'))),
		currency: v.string(),
		type: v.union(v.literal('one_time'), v.literal('recurring'))
	},
	handler: async (ctx, args) => {
		const productId = await ctx.db.insert('products', {
			stripeProductId: args.stripeProductId,
			name: args.name,
			description: args.description,
			active: true,
			createdAt: Date.now(),
			updatedAt: Date.now()
		} as any);

		await ctx.db.insert('prices', {
			stripePriceId: args.stripePriceId,
			stripeProductId: args.stripeProductId,
			active: true,
			currency: args.currency,
			type: args.type,
			unitAmount: args.price,
			interval: args.interval,
			createdAt: Date.now(),
			updatedAt: Date.now()
		} as any);

		return productId;
	}
});

export const listProductsHandler = async (ctx: QueryCtx) => {
	await requireAdminPermission(ctx, ADMIN_PERMISSIONS.BILLING);

	const products = await ctx.db.query('products').collect();
	const prices = await ctx.db.query('prices').collect();

	return products.map((product) => ({
		...product,
		prices: prices.filter((price) => price.stripeProductId === product.stripeProductId)
	}));
};

export const listProducts = query({
	args: {},
	handler: listProductsHandler
});

/**
 * Retrieves audit logs for the monitoring dashboard.
 */
export const getLogs = query({
	args: {
		level: v.optional(v.union(v.literal('info'), v.literal('warn'), v.literal('error'), v.literal('all'))),
		service: v.optional(v.string()),
		search: v.optional(v.string()),
		paginationOpts: paginationOptsValidator
	},
	handler: async (ctx, args) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.MONITORING);

		let q;

		if (args.search) {
			q = ctx.db.query('audit_logs').withSearchIndex('search_message', (query) => {
				let searchQ = query.search('message', args.search!);
				if (args.level && args.level !== 'all') {
					searchQ = searchQ.eq('level', args.level);
				}
				if (args.service) {
					searchQ = searchQ.eq('service', args.service);
				}
				return searchQ;
			});
			// Note: search results can't be ordered by timestamp explicitly in the same query easily if we want latest first, 
			// but withSearchIndex usually returns relevant matches.
			return await q.paginate(args.paginationOpts);
		}

		if (args.level && args.level !== 'all') {
			q = ctx.db
				.query('audit_logs')
				.withIndex('level_timestamp', (query) => query.eq('level', args.level as any));
		} else if (args.service) {
			q = ctx.db
				.query('audit_logs')
				.withIndex('service', (query) => query.eq('service', args.service!));
		} else {
			q = ctx.db.query('audit_logs').withIndex('timestamp');
		}

		return await q.order('desc').paginate(args.paginationOpts);
	}
});

/**
 * Internal mutation to log system events.
 */
export const logEventInternal = internalMutation({
	args: {
		userId: v.optional(v.id('user')),
		organizationId: v.optional(v.id('organization')),
		action: v.string(),
		message: v.optional(v.string()),
		entityId: v.optional(v.string()),
		entityType: v.optional(v.string()),
		metadata: v.optional(v.any()),
		level: v.union(v.literal('info'), v.literal('warn'), v.literal('error')),
		service: v.string()
	},
	handler: async (ctx, args) => {
		await ctx.db.insert('audit_logs', {
			...args,
			timestamp: Date.now()
		});
	}
});

/**
 * Retrieves performance metrics for the monitoring dashboard.
 */
export const getPerformanceMetrics = query({
	args: {},
	handler: async (ctx) => {
		await requireAdminPermission(ctx, ADMIN_PERMISSIONS.MONITORING);

		// In a real implementation, this would aggregate from a metrics table.
		// For now, we return data that fits the dashboard's requirements.
		return {
			latency: [
				{ time: '10:00', avg: 45, p95: 120 },
				{ time: '10:05', avg: 42, p95: 115 },
				{ time: '10:10', avg: 48, p95: 130 },
				{ time: '10:15', avg: 50, p95: 140 },
				{ time: '10:20', avg: 44, p95: 118 }
			],
			errorRates: [
				{ time: '10:00', rate: 0.01 },
				{ time: '10:05', rate: 0.02 },
				{ time: '10:10', rate: 0.01 },
				{ time: '10:15', rate: 0.03 },
				{ time: '10:20', rate: 0.01 }
			],
			usage: {
				totalUdfCalls: 12500,
				storageUsed: 4.2,
				activeUsers: 85
			}
		};
	}
});

