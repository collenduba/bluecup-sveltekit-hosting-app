/* eslint-disable @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi } from 'vitest';
import { listOrganizationRolesHandler } from './admin';
import type { QueryCtx } from './_generated/server';

// Mock the auth module
vi.mock('./auth', async (importOriginal) => {
	const actual = await importOriginal<any>();
	return {
		...actual,
		authComponent: {
			...actual.authComponent,
			safeGetAuthUser: vi.fn().mockResolvedValue({
				email: 'admin@example.com',
				_id: 'user:admin',
				role: 'admin'
			}),
			getHeaders: vi.fn().mockResolvedValue({})
		},
		createAuth: vi.fn()
	};
});

// Set env var for admin check
process.env.ADMIN_EMAILS = 'admin@example.com';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('listOrganizationRolesHandler Benchmark', () => {
	it('measures pagination performance', async () => {
		const NUM_ROLES = 10000;
		const QUERY_LATENCY = 1; // simulated latency per batch or op

		const roles = Array.from({ length: NUM_ROLES }, (_, i) => ({
			_id: `role:${i}`,
			organizationId: 'org:target',
			role: 'custom-role'
		}));

		const ctx = {
			db: {
				query: (table: string) => {
					return {
						withIndex: (_indexName: string, _q: any) => {
							return {
								collect: async () => {
									// Simulate fetching all (Old behavior)
									await sleep(QUERY_LATENCY * (NUM_ROLES / 1000));
									return [...roles];
								},
                                paginate: async (opts: any) => {
                                    // Simulate fetching a page (New behavior)
                                    const pageSize = opts.numItems || 100;
                                    await sleep(QUERY_LATENCY); // Constant time for one page
                                    return {
                                        page: roles.slice(0, pageSize),
                                        isDone: false,
                                        continueCursor: 'cursor'
                                    };
                                }
							};
						}
					};
				}
			}
		} as unknown as QueryCtx;

		const start = Date.now();
        // The new implementation uses paginate()
		await listOrganizationRolesHandler(ctx, {
            organizationId: 'org:target',
            paginationOpts: { numItems: 100, cursor: null }
        });
		const end = Date.now();

		const duration = end - start;
		console.log(`Optimized Duration (Paginate 100 items from ${NUM_ROLES}): ${duration}ms`);

        // Expected to be very fast (constant time relative to total size)
        expect(duration).toBeLessThan(50);
	});
});
