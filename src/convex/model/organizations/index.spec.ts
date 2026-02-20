/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createOrganizationModel } from './index';
import { authComponent, createAuth } from '../../auth';

// Mock dependencies
vi.mock('../../auth', () => ({
	authComponent: {
		safeGetAuthUser: vi.fn(),
		getHeaders: vi.fn()
	},
	createAuth: vi.fn(),
	isPlatformAdmin: vi.fn()
}));

// Mock `components` from _generated/api
vi.mock('../../_generated/api', () => ({
	components: {
		betterAuth: {
			user: {
				updateUser: 'internal.betterAuth.user:updateUser'
			}
		}
	}
}));

describe('createOrganizationModel', () => {
	let mockCtx: any;
	let mockAuthApi: any;

	beforeEach(() => {
		mockCtx = {
			db: {
				get: vi.fn().mockResolvedValue({ _id: 'user-123' }),
				query: vi.fn().mockReturnValue({
					withIndex: vi.fn().mockReturnThis(),
					first: vi.fn().mockResolvedValue(null)
				})
			},
			runMutation: vi.fn(),
			storage: {
				getUrl: vi.fn().mockResolvedValue('https://example.com/logo.png')
			}
		};

		mockAuthApi = {
			checkOrganizationSlug: vi.fn(), // Simulate slug check pass
			createOrganization: vi.fn().mockResolvedValue({ id: 'org-123' }),
			setActiveOrganization: vi.fn(),
			updateUser: vi.fn()
		};

		(createAuth as any).mockReturnValue({
			api: mockAuthApi
		});

		// Reset mocks
		vi.clearAllMocks();
	});

	it('should skip setting active organization if session is missing (e.g. user creation)', async () => {
		// Setup: No user session (simulates user creation flow)
		(authComponent.safeGetAuthUser as any).mockResolvedValue(null);

		const args = {
			userId: 'user-123',
			name: 'My Org',
			slug: 'my-org'
		};

		// Execute
		const result = await createOrganizationModel(mockCtx, args);

		// Assertions
		expect(result).toBe('org-123');
		expect(mockAuthApi.createOrganization).toHaveBeenCalled();
		expect(mockAuthApi.setActiveOrganization).not.toHaveBeenCalled(); // Should be skipped!
	});

	it('should skip setting active organization if creating for another user', async () => {
		// Setup: Current user is different (e.g. admin)
		(authComponent.safeGetAuthUser as any).mockResolvedValue({ _id: 'admin-456' });

		const args = {
			userId: 'user-123',
			name: 'My Org',
			slug: 'my-org'
		};

		// Execute
		const result = await createOrganizationModel(mockCtx, args);

		// Assertions
		expect(result).toBe('org-123');
		expect(mockAuthApi.createOrganization).toHaveBeenCalled();
		expect(mockAuthApi.setActiveOrganization).not.toHaveBeenCalled(); // Should be skipped!
	});

	it('should set active organization if creating for self', async () => {
		// Setup: Current user is same as target user
		(authComponent.safeGetAuthUser as any).mockResolvedValue({ _id: 'user-123' });

		const args = {
			userId: 'user-123',
			name: 'My Org',
			slug: 'my-org'
		};

		// Execute
		const result = await createOrganizationModel(mockCtx, args);

		// Assertions
		expect(result).toBe('org-123');
		expect(mockAuthApi.createOrganization).toHaveBeenCalled();
		expect(mockAuthApi.setActiveOrganization).toHaveBeenCalledWith(
			expect.objectContaining({
				body: { organizationId: 'org-123' }
			})
		);
	});

	it('should skip setting active organization if explicitly requested (skipActiveOrganization: true)', async () => {
		// Setup: Current user is same as target user, BUT skip flag is true
		(authComponent.safeGetAuthUser as any).mockResolvedValue({ _id: 'user-123' });

		const args = {
			userId: 'user-123',
			name: 'My Org',
			slug: 'my-org',
			skipActiveOrganization: true
		};

		// Execute
		const result = await createOrganizationModel(mockCtx, args);

		// Assertions
		expect(result).toBe('org-123');
		expect(mockAuthApi.createOrganization).toHaveBeenCalled();
		expect(mockAuthApi.setActiveOrganization).not.toHaveBeenCalled(); // Should be skipped!
	});
});
