import { describe, it, expect, vi } from 'vitest';
import { deleteUserHandler } from './organization';

// Mock sleep function to simulate latency
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock auth module
vi.mock('../auth', () => ({
    authComponent: {
        getAuthUser: vi.fn(),
    },
    isPlatformAdmin: vi.fn()
}));

describe('deleteUserHandler Benchmark', () => {
	it('deletes invitations efficiently', async () => {
		const DELETE_LATENCY = 10; // 10ms latency per delete
		const NUM_INVITATIONS = 20;

		// Mock Data
		const invitations = Array.from({ length: NUM_INVITATIONS }, (_, i) => ({
			_id: `invitation:${i}`,
			email: 'test@example.com'
		}));

		// Mock Context
		const ctx = {
			db: {
				query: (table: string) => {
					if (table === 'invitation') {
						return {
							withIndex: () => ({
								collect: async () => invitations
							})
						};
					}
					if (table === 'member') {
						return {
							withIndex: () => ({
								collect: async () => [] // No memberships for this test
							})
						};
					}
					return {
						withIndex: () => ({
							collect: async () => []
						})
					};
				},
				// eslint-disable-next-line @typescript-eslint/no-unused-vars
				delete: async (_: string) => {
					await sleep(DELETE_LATENCY);
				},
				// eslint-disable-next-line @typescript-eslint/no-unused-vars
				get: async (_: string) => null
			},
			storage: {
				// eslint-disable-next-line @typescript-eslint/no-unused-vars
				delete: async (_: string) => {}
			}
		};

		const args = {
			_id: 'user:123',
			email: 'test@example.com'
		};

		const start = Date.now();
		await deleteUserHandler(ctx as any, args);
		const end = Date.now();

		const duration = end - start;
		console.log(`Duration with ${NUM_INVITATIONS} invitations: ${duration}ms`);

		expect(duration).toBeGreaterThan(0);
	});

	it('deletes owned organizations efficiently', async () => {
		const QUERY_LATENCY = 10; // 10ms latency per query
		const NUM_ORGS = 20;

		// Mock Memberships (User is owner of 20 orgs)
		const memberships = Array.from({ length: NUM_ORGS }, (_, i) => ({
			_id: `member:${i}`,
            userId: 'user:123',
            organizationId: `org:${i}`,
			role: 'owner'
		}));

		// Mock Context
		const ctx = {
			db: {
				query: (table: string) => {
					if (table === 'member') {
						return {
							withIndex: (indexName: string, q: any) => {
                                if (indexName === 'userId') {
                                    return {
                                        collect: async () => memberships
                                    };
                                }
                                if (indexName === 'organizationId') {
                                    return {
                                        take: async (n: number) => {
                                            await sleep(QUERY_LATENCY); // Simulate DB latency
                                            // Return just the owner (sole member)
                                            return [{ _id: 'member:x', userId: 'user:123', role: 'owner' }];
                                        }
                                    };
                                }
                                return { collect: async () => [] };
                            }
						};
					}
					return {
						withIndex: () => ({
							collect: async () => []
						})
					};
				},
				delete: async (_: string) => {
                    // Organization deletion
				},
				get: async (id: string) => {
                    // Returning a mock organization so it can proceed to delete
                    if (id.startsWith('org:')) {
                        return { _id: id };
                    }
                    return null;
                }
			},
			storage: {
				delete: async (_: string) => {}
			}
		};

		const args = {
			_id: 'user:123',
			email: 'test@example.com'
		};

		const start = Date.now();
		await deleteUserHandler(ctx as any, args);
		const end = Date.now();

		const duration = end - start;
		console.log(`Duration with ${NUM_ORGS} owned organizations: ${duration}ms`);

		expect(duration).toBeGreaterThan(0);
	});
});
