/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock schema before importing organization
vi.mock('./schema', () => ({
	default: {
		tables: {
			organization: { validator: { fields: {} } },
			user: { validator: { fields: {} } }
		}
	}
}));

// Mock generated server
vi.mock('./_generated/server', () => ({
	mutation: (args: any) => args,
	query: (args: any) => args
}));

// Mock convex-helpers
vi.mock('convex-helpers/validators', () => ({
	partial: (fields: any) => fields,
	withSystemFields: (name: any, fields: any) => fields
}));

// Mock auth
const { mockGetAuthUser } = vi.hoisted(() => {
	return { mockGetAuthUser: vi.fn() };
});

vi.mock('../auth', () => ({
	authComponent: {
		getAuthUser: mockGetAuthUser
	}
}));

// Import the module under test
import { updateOrganization } from './organization';

describe('updateOrganization Security', () => {
	let mockCtx: any;
	let mockQuery: any;

	beforeEach(() => {
		vi.clearAllMocks();

		mockQuery = {
			withIndex: vi.fn().mockReturnThis(),
			first: vi.fn(),
			eq: vi.fn().mockReturnThis()
		};

		mockCtx = {
			db: {
				patch: vi.fn(),
				query: vi.fn().mockReturnValue(mockQuery)
			}
		};
	});

	it('should throw Unauthorized if user is not authenticated', async () => {
		mockGetAuthUser.mockResolvedValue(null);
		const handler = (updateOrganization as any).handler;

		await expect(handler(mockCtx, { organizationId: 'org1', data: {} })).rejects.toThrow(
			'Unauthorized'
		);

		expect(mockCtx.db.patch).not.toHaveBeenCalled();
	});

	it('should throw Unauthorized if user is not a member', async () => {
		mockGetAuthUser.mockResolvedValue({ _id: 'user1' });
		mockQuery.first.mockResolvedValue(null); // No membership found

		const handler = (updateOrganization as any).handler;

		await expect(handler(mockCtx, { organizationId: 'org1', data: {} })).rejects.toThrow(
			'Unauthorized'
		);

		expect(mockCtx.db.patch).not.toHaveBeenCalled();
	});

	it('should throw error if user is a member but not owner/admin', async () => {
		mockGetAuthUser.mockResolvedValue({ _id: 'user1' });
		mockQuery.first.mockResolvedValue({ role: 'member' });

		const handler = (updateOrganization as any).handler;

		await expect(handler(mockCtx, { organizationId: 'org1', data: {} })).rejects.toThrow(
			'You do not have permission to update this organization'
		);

		expect(mockCtx.db.patch).not.toHaveBeenCalled();
	});

	it('should allow update if user is owner', async () => {
		mockGetAuthUser.mockResolvedValue({ _id: 'user1' });
		mockQuery.first.mockResolvedValue({ role: 'owner' });

		const handler = (updateOrganization as any).handler;

		await handler(mockCtx, { organizationId: 'org1', data: { name: 'New Name' } });

		expect(mockCtx.db.patch).toHaveBeenCalledWith('org1', { name: 'New Name' });
	});

	it('should allow update if user is admin', async () => {
		mockGetAuthUser.mockResolvedValue({ _id: 'user1' });
		mockQuery.first.mockResolvedValue({ role: 'admin' });

		const handler = (updateOrganization as any).handler;

		await handler(mockCtx, { organizationId: 'org1', data: { name: 'New Name' } });

		expect(mockCtx.db.patch).toHaveBeenCalledWith('org1', { name: 'New Name' });
	});
});
