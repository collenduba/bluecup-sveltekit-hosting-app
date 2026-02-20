/* eslint-disable */
import { describe, it, expect, vi, beforeEach } from 'vitest';

// Use vi.hoisted to ensure mock variable is available
const { mockMutation } = vi.hoisted(() => {
	return { mockMutation: vi.fn((config) => config) };
});

vi.mock('./_generated/server', () => ({
	mutation: mockMutation,
	query: vi.fn()
}));

// Mock schema and helpers
vi.mock('./schema', () => ({
	default: {
		tables: {
			user: { validator: { fields: {} } },
			organization: { validator: { fields: {} } }
		}
	}
}));
vi.mock('convex-helpers/validators', () => ({
	withSystemFields: (_name: any, _fields: any) => ({}),
	partial: (_fields: any) => ({})
}));
vi.mock('convex-helpers', () => ({
	omit: (_obj: any, _keys: any) => ({})
}));

import { deleteUser } from './organization';

describe('deleteUser Performance Optimization', () => {
	let mockCtx: any;
	let mockQuery: any;

	beforeEach(() => {
		// Reset mocks
		vi.clearAllMocks();

		mockQuery = {
			withIndex: vi.fn().mockReturnThis(),
			collect: vi.fn().mockResolvedValue([]),
			take: vi.fn().mockResolvedValue([]),
			filter: vi.fn().mockReturnThis(),
			order: vi.fn().mockReturnThis(),
			eq: vi.fn().mockReturnThis(),
			first: vi.fn().mockResolvedValue(null)
		};

		mockCtx = {
			db: {
				query: vi.fn().mockReturnValue(mockQuery),
				delete: vi.fn().mockResolvedValue(undefined),
				get: vi.fn().mockResolvedValue(null),
				patch: vi.fn().mockResolvedValue(undefined)
			},
			storage: {
				delete: vi.fn()
			}
		};
	});

	it('should use take(2) instead of collect() to check for organization members', async () => {
		const userId = 'user123';
		const orgId = 'org123';
		const membershipId = 'mem123';

		// 1. Mock user memberships query (first collect)
		mockQuery.collect.mockResolvedValueOnce([
			{ _id: membershipId, userId, organizationId: orgId, role: 'owner' }
		]);

		// 2. Mock org members query
		const orgMembers = [
			{ _id: 'mem1', userId: 'other1' },
			{ _id: 'mem2', userId: 'other2' }
		];

		// Setup responses
		mockQuery.take.mockResolvedValueOnce(orgMembers);

		// We assume deleteUser is the object returned by mutation() mock, which is just the args
		const handler = (deleteUser as any).handler;

		// Execute
		try {
			await handler(mockCtx, { _id: userId, email: 'test@example.com' });
		} catch (e: any) {
			// Expected error
			if (
				!e.message.includes(
					'Cannot delete user: You are the owner of an organization that has other members'
				)
			) {
				throw e;
			}
		}

		// Verify that take(2) was called
		expect(mockQuery.take).toHaveBeenCalledWith(2);

		// Verify that collect was NOT called for the second query
		// The first call was for user memberships (which is correct to be collect)
		expect(mockQuery.collect).toHaveBeenCalledTimes(1);
	});
});
