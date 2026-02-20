/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getOrganizationRoleHandler } from './queries';
import { authComponent, createAuth } from '../auth';

// Mock dependencies
vi.mock('../auth', () => ({
	authComponent: {
		safeGetAuthUser: vi.fn(),
		getHeaders: vi.fn().mockResolvedValue({})
	},
	createAuth: vi.fn()
}));

describe('getOrganizationRoleHandler', () => {
	let mockCtx: any;
	let mockAuthApi: any;
	let mockDbQuery: any;
	let mockWithIndex: any;
	let mockUnique: any;

	beforeEach(() => {
		mockUnique = vi.fn();
		mockWithIndex = vi.fn().mockReturnValue({ unique: mockUnique });
		mockDbQuery = vi.fn().mockReturnValue({ withIndex: mockWithIndex });

		mockCtx = {
			db: {
				query: mockDbQuery
			}
		};

		mockAuthApi = {
			listMembers: vi.fn(),
			getActiveMember: vi.fn()
		};

		(createAuth as any).mockReturnValue({
			api: mockAuthApi,
			$Infer: { Member: { role: 'string' } }
		});
	});

	it('should query the member table directly using index (optimized)', async () => {
		const user = { _id: 'user123' };
		(authComponent.safeGetAuthUser as any).mockResolvedValue(user);

		mockUnique.mockResolvedValue({ role: 'admin' });

		const result = await getOrganizationRoleHandler(mockCtx, { organizationId: 'org123' });

		expect(result).toBe('admin');
		// Should NOT call auth.api
		expect(mockAuthApi.listMembers).not.toHaveBeenCalled();
		expect(mockAuthApi.getActiveMember).not.toHaveBeenCalled();

		// Should call DB
		expect(mockDbQuery).toHaveBeenCalledWith('member');
		expect(mockWithIndex).toHaveBeenCalledWith('organizationId_userId', expect.any(Function));
	});

	it('should fallback to user.activeOrganizationId if no orgId provided', async () => {
		const user = { _id: 'user123', activeOrganizationId: 'orgActive' };
		(authComponent.safeGetAuthUser as any).mockResolvedValue(user);

		mockUnique.mockResolvedValue({ role: 'member' });

		const result = await getOrganizationRoleHandler(mockCtx, {});

		expect(result).toBe('member');

		// Verify correct organizationId was used in query
		// We can inspect the query function passed to withIndex
		const queryFn = mockWithIndex.mock.calls[0][1];
		const mockQ = { eq: vi.fn().mockReturnThis() };
		queryFn(mockQ);

		expect(mockQ.eq).toHaveBeenCalledWith('organizationId', 'orgActive');
		expect(mockQ.eq).toHaveBeenCalledWith('userId', 'user123');
	});
});
