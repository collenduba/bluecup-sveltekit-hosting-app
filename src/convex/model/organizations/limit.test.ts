import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mocks first
const { mockGetAuthUser, mockRunMutation } = vi.hoisted(() => {
	return { mockGetAuthUser: vi.fn(), mockRunMutation: vi.fn() };
});

vi.mock('../../auth', async (importOriginal) => {
	const actual = await importOriginal<any>();
	return {
		...actual,
		authComponent: {
			...actual.authComponent,
			safeGetAuthUser: mockGetAuthUser,
			getAuthUser: mockGetAuthUser,
			getHeaders: vi.fn().mockResolvedValue({})
		},
		createAuth: () => ({
			api: {
				checkOrganizationSlug: vi.fn().mockResolvedValue(true),
				createOrganization: vi.fn().mockResolvedValue({ id: 'new-org-id', slug: 'new-slug' }),
				setActiveOrganization: vi.fn().mockResolvedValue(true),
				updateUser: vi.fn().mockResolvedValue(true),
				getFullOrganization: vi.fn().mockResolvedValue({ id: 'org1', slug: 'org-slug' }),
				listOrganizations: vi.fn().mockResolvedValue([])
			},
			$Infer: {
				Organization: {}
			}
		})
	};
});

vi.mock('../../_generated/server', () => ({
	mutation: (args: any) => args,
	query: (args: any) => args,
    internalMutation: (args: any) => args
}));

vi.mock('../../_generated/api', () => ({
    components: {
        betterAuth: {
            user: { updateUser: 'updateUser' }
        }
    }
}));


vi.mock('convex-helpers/validators', () => ({
	partial: (fields: any) => fields,
	withSystemFields: (name: any, fields: any) => fields
}));

import { createOrganizationModel } from './index';
import { ConvexError } from 'convex/values';

describe('Organization Creation Limit', () => {
	let mockCtx: any;
	let mockQuery: any;

	beforeEach(() => {
		vi.clearAllMocks();

		mockQuery = {
			withIndex: vi.fn().mockReturnThis(),
			first: vi.fn().mockResolvedValue(null), // Default: No existing membership
			collect: vi.fn().mockResolvedValue([]),
			eq: vi.fn().mockReturnThis()
		};

		mockCtx = {
			db: {
				query: vi.fn().mockReturnValue(mockQuery),
				insert: vi.fn().mockResolvedValue('new-id'),
                patch: vi.fn(),
                get: vi.fn().mockImplementation(async (id) => {
                    return { _id: id, email: 'user@example.com', role: 'member' };
                })
			},
            runMutation: mockRunMutation,
            storage: {
                getUrl: vi.fn()
            }
		};
        delete process.env.ADMIN_EMAILS;
	});

	it('should prevent standard user from creating a second organization', async () => {
        // Simulate existing membership
        mockQuery.first.mockResolvedValue({ _id: 'mem1', userId: 'user1', organizationId: 'org1' });

		await expect(createOrganizationModel(mockCtx, {
			userId: 'user1',
			name: 'Second Org',
			slug: 'second-org'
		})).rejects.toThrow('You are already a member of an organization');
	});

    it('should allow user with no organization to create one', async () => {
        // No membership (default mockQuery.first returns null)

        await expect(createOrganizationModel(mockCtx, {
            userId: 'user1',
            name: 'First Org',
            slug: 'first-org'
        })).resolves.toBe('new-org-id');
    });

    it('should allow platform super-admin (role) to create multiple organizations', async () => {
        // Mock user as admin
        mockCtx.db.get.mockResolvedValue({ _id: 'admin1', email: 'admin@example.com', role: 'admin' });

        // Simulate existing membership
        mockQuery.first.mockResolvedValue({ _id: 'mem1', userId: 'admin1', organizationId: 'org1' });

        await expect(createOrganizationModel(mockCtx, {
            userId: 'admin1',
            name: 'Second Org',
            slug: 'second-org'
        })).resolves.toBe('new-org-id');
    });

    it('should allow platform super-admin (env email) to create multiple organizations', async () => {
        process.env.ADMIN_EMAILS = 'super@example.com';
        // Mock user email matches
        mockCtx.db.get.mockResolvedValue({ _id: 'super1', email: 'super@example.com', role: 'member' });

        // Simulate existing membership
        mockQuery.first.mockResolvedValue({ _id: 'mem1', userId: 'super1', organizationId: 'org1' });

        await expect(createOrganizationModel(mockCtx, {
            userId: 'super1',
            name: 'Second Org',
            slug: 'second-org'
        })).resolves.toBe('new-org-id');
    });
});
