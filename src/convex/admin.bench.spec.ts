/* eslint-disable @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi } from 'vitest';
import { deleteUserHandler } from './admin';

// Mock the auth module
vi.mock('./auth', async (importOriginal) => {
	const actual = await importOriginal<any>();
	return {
		...actual,
		authComponent: {
			...actual.authComponent,
			safeGetAuthUser: vi.fn().mockResolvedValue({
				email: 'admin@example.com',
				_id: 'user:admin'
			}),
			getHeaders: vi.fn().mockResolvedValue({})
		},
		createAuth: vi.fn().mockReturnValue({
			api: {
				deleteUser: vi.fn().mockResolvedValue({}),
				admin: {
					removeUser: vi.fn().mockResolvedValue({})
				}
			}
		})
	};
});

// Set env var for admin check
process.env.ADMIN_EMAILS = 'admin@example.com';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('deleteUserHandler Benchmark', () => {
	it('measures batched deletion performance', async () => {
		const DELETE_LATENCY = 10;
		const QUERY_LATENCY = 20;
		const NUM_SESSIONS = 50;
		const NUM_MEMBERS = 50;

		const sessions = Array.from({ length: NUM_SESSIONS }, (_, i) => ({
			_id: `session:${i}`,
			userId: 'user:target'
		}));
		const members = Array.from({ length: NUM_MEMBERS }, (_, i) => ({
			_id: `member:${i}`,
			userId: 'user:target'
		}));

		const ctx = {
			db: {
				get: async (_id: string) => {
					if (_id === 'user:target') return { _id: 'user:target', email: 'target@example.com' };
					return null;
				},
				delete: async (_id: string) => {
					await sleep(DELETE_LATENCY);
				},
				query: (table: string) => {
					return {
						withIndex: (_indexName: string, _q: any) => {
							return {
								collect: async () => {
									await sleep(QUERY_LATENCY);
									if (table === 'session') return [...sessions];
									if (table === 'member') return [...members];
									return [];
								}
							};
						}
					};
				}
			},
			storage: {
				delete: async (_id: string) => {}
			}
		} as any;

		const start = Date.now();
		await deleteUserHandler(ctx, { userId: 'user:target' as any });
		const end = Date.now();

		const duration = end - start;
		console.log(`Optimized Duration (Parallel): ${duration}ms`);

		// Expected: ~40ms (10ms delete user + max(20ms query) + max(10ms batch delete))
		// Sequential would be > 130ms
		expect(duration).toBeLessThan(100);
	});
});
