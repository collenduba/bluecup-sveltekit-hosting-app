/**
 * CSP Violations Monitoring
 * 
 * Functions for storing and retrieving CSP violation reports.
 */

import { mutation, query } from './_generated/server';
import { v } from 'convex/values';
import { paginationOptsValidator } from 'convex/server';

/**
 * Stores a CSP violation report
 */
export const storeViolation = mutation({
	args: {
		blockedUri: v.string(),
		directive: v.string(),
		effectiveDirective: v.string(),
		originalPolicy: v.string(),
		sourceFile: v.optional(v.string()),
		lineNumber: v.optional(v.number()),
		columnNumber: v.optional(v.number()),
		documentUri: v.optional(v.string()),
		referrer: v.optional(v.string()),
		userAgent: v.optional(v.string())
	},
	handler: async (ctx, args) => {
		await ctx.db.insert('csp_violations', {
			...args,
			status: 'new',
			timestamp: Date.now()
		});
	}
});

/**
 * Gets recent CSP violations
 */
export const getViolations = query({
	args: {
		paginationOpts: paginationOptsValidator,
		status: v.optional(v.union(v.literal('new'), v.literal('reviewed'), v.literal('resolved'), v.literal('ignored'))),
		directive: v.optional(v.string())
	},
	handler: async (ctx, args) => {
		let q;

		if (args.status) {
			q = ctx.db
				.query('csp_violations')
				.withIndex('status', (q) => q.eq('status', args.status!));
		} else if (args.directive) {
			q = ctx.db
				.query('csp_violations')
				.withIndex('directive', (q) => q.eq('directive', args.directive!));
		} else {
			q = ctx.db.query('csp_violations');
		}

		return await q.order('desc').paginate(args.paginationOpts);
	}
});

/**
 * Gets CSP violation statistics
 */
export const getViolationStats = query({
	args: {},
	handler: async (ctx) => {
		const violations = await ctx.db.query('csp_violations').collect();
		
		const stats = {
			total: violations.length,
			new: violations.filter(v => v.status === 'new').length,
			reviewed: violations.filter(v => v.status === 'reviewed').length,
			resolved: violations.filter(v => v.status === 'resolved').length,
			ignored: violations.filter(v => v.status === 'ignored').length,
			topBlockedUris: [] as { uri: string; count: number }[],
			topDirectives: [] as { directive: string; count: number }[]
		};

		// Calculate top blocked URIs
		const uriCounts = new Map<string, number>();
		violations.forEach(v => {
			const count = uriCounts.get(v.blockedUri) || 0;
			uriCounts.set(v.blockedUri, count + 1);
		});
		stats.topBlockedUris = Array.from(uriCounts.entries())
			.map(([uri, count]) => ({ uri, count }))
			.sort((a, b) => b.count - a.count)
			.slice(0, 10);

		// Calculate top directives
		const directiveCounts = new Map<string, number>();
		violations.forEach(v => {
			const count = directiveCounts.get(v.directive) || 0;
			directiveCounts.set(v.directive, count + 1);
		});
		stats.topDirectives = Array.from(directiveCounts.entries())
			.map(([directive, count]) => ({ directive, count }))
			.sort((a, b) => b.count - a.count)
			.slice(0, 10);

		return stats;
	}
});

/**
 * Marks a violation as reviewed
 */
export const markAsReviewed = mutation({
	args: {
		violationId: v.id('csp_violations')
	},
	handler: async (ctx, args) => {
		await ctx.db.patch(args.violationId, {
			status: 'reviewed'
		});
	}
});

/**
 * Marks a violation as resolved
 */
export const markAsResolved = mutation({
	args: {
		violationId: v.id('csp_violations')
	},
	handler: async (ctx, args) => {
		await ctx.db.patch(args.violationId, {
			status: 'resolved'
		});
	}
});

/**
 * Marks a violation as ignored
 */
export const markAsIgnored = mutation({
	args: {
		violationId: v.id('csp_violations')
	},
	handler: async (ctx, args) => {
		await ctx.db.patch(args.violationId, {
			status: 'ignored'
		});
	}
});

/**
 * Clears old resolved/ignored violations (older than 30 days)
 */
export const clearOldViolations = mutation({
	args: {},
	handler: async (ctx) => {
		const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
		
		const oldViolations = await ctx.db
			.query('csp_violations')
			.withIndex('timestamp', (q) => q.lt('timestamp', thirtyDaysAgo))
			.filter((q) => q.or(
				q.eq(q.field('status'), 'resolved'),
				q.eq(q.field('status'), 'ignored')
			))
			.collect();

		for (const violation of oldViolations) {
			await ctx.db.delete(violation._id);
		}

		return oldViolations.length;
	}
});
