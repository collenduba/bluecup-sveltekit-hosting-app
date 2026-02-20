import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';
import { tables } from './betterAuth/schema';

export const ADMIN_PERMISSIONS = {
	USERS: 'users',
	ORGANIZATIONS: 'organizations',
	BILLING: 'billing',
	MONITORING: 'monitoring'
} as const;

export type AdminPermission = (typeof ADMIN_PERMISSIONS)[keyof typeof ADMIN_PERMISSIONS];

const schema = defineSchema({
	...tables,
	admin_roles: defineTable({
		name: v.string(),
		description: v.optional(v.string()),
		permissions: v.array(v.string()),
		createdAt: v.number(),
		updatedAt: v.number()
	}).index('name', ['name']),
	admin_user_roles: defineTable({
		userId: v.id('user'),
		roleId: v.id('admin_roles')
	})
		.index('userId', ['userId'])
		.index('roleId', ['roleId']),
	audit_logs: defineTable({
		userId: v.optional(v.id('user')),
		organizationId: v.optional(v.id('organization')),
		action: v.string(),
		message: v.optional(v.string()), // Added for full-text search
		entityId: v.optional(v.string()),
		entityType: v.optional(v.string()),
		metadata: v.optional(v.any()),
		level: v.union(v.literal('info'), v.literal('warn'), v.literal('error')),
		service: v.string(),
		timestamp: v.number()
	})
		.index('timestamp', ['timestamp'])
		.index('level_timestamp', ['level', 'timestamp'])
		.index('userId', ['userId'])
		.index('organizationId', ['organizationId'])
		.index('service', ['service'])
		.searchIndex('search_message', {
			searchField: 'message',
			filterFields: ['level', 'service']
		}),
	products: defineTable({
		stripeProductId: v.string(),
		name: v.string(),
		description: v.optional(v.string()),
		active: v.boolean(),
		metadata: v.optional(v.any()),
		createdAt: v.number(),
		updatedAt: v.number()
	}).index('stripeProductId', ['stripeProductId']),
	prices: defineTable({
		stripePriceId: v.string(),
		stripeProductId: v.string(),
		active: v.boolean(),
		currency: v.string(),
		type: v.union(v.literal('one_time'), v.literal('recurring')),
		unitAmount: v.number(), // in cents
		interval: v.optional(v.union(v.literal('day'), v.literal('week'), v.literal('month'), v.literal('year'))),
		intervalCount: v.optional(v.number()),
		metadata: v.optional(v.any()),
		createdAt: v.number(),
		updatedAt: v.number()
	})
		.index('stripePriceId', ['stripePriceId'])
		.index('stripeProductId', ['stripeProductId']),
	csp_violations: defineTable({
		blockedUri: v.string(),
		directive: v.string(),
		effectiveDirective: v.string(),
		originalPolicy: v.string(),
		sourceFile: v.optional(v.string()),
		lineNumber: v.optional(v.number()),
		columnNumber: v.optional(v.number()),
		documentUri: v.optional(v.string()),
		referrer: v.optional(v.string()),
		status: v.union(v.literal('new'), v.literal('reviewed'), v.literal('resolved'), v.literal('ignored')),
		timestamp: v.number(),
		userAgent: v.optional(v.string())
	})
		.index('timestamp', ['timestamp'])
		.index('directive', ['directive'])
		.index('status', ['status'])
		.index('blockedUri', ['blockedUri'])
});

export default schema;
