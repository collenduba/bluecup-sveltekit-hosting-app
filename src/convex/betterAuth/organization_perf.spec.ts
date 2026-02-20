import { describe, it, expect, vi } from 'vitest';
import { listMembersHandler } from './organization';

describe('listMembers Performance', () => {
    it('fetches user data ONLY for the requested page (Optimized)', async () => {
        const TOTAL_MEMBERS = 100;
        const PAGE_SIZE = 10;
        const ORG_ID = 'org:123';

        // Mock Data
        const members = Array.from({ length: TOTAL_MEMBERS }, (_, i) => ({
            _id: `member:${i}`,
            organizationId: ORG_ID,
            userId: `user:${i}`,
            role: 'member'
        }));

        // Spy on get to count calls
        const getSpy = vi.fn().mockResolvedValue({ name: 'Test User' });

        // Mock Context
        const ctx = {
            db: {
                query: (table: string) => {
                    if (table === 'member') {
                        return {
                            withIndex: () => ({
                                // Current implementation uses collect() - KEEP FOR REFERENCE but not used anymore
                                collect: async () => members,
                                // Optimized implementation uses take()
                                take: async (n: number) => {
                                    return members.slice(0, n);
                                },
                                // Keep paginate for completeness
                                paginate: async (opts: any) => {
                                    const limit = opts?.numItems || 10;
                                    const page = members.slice(0, limit);
                                    return {
                                        page,
                                        isDone: limit >= members.length,
                                        continueCursor: 'cursor'
                                    };
                                }
                            })
                        };
                    }
                    return {
                        withIndex: () => ({ collect: async () => [] })
                    };
                },
                get: getSpy
            }
        };

        const args = {
            organizationId: ORG_ID,
            limit: PAGE_SIZE
        };

        // Call the function
        const result = await listMembersHandler(ctx as any, args);

        // --- VERIFICATION ---

        // In the optimized implementation, we expect only PAGE_SIZE calls to db.get
        console.log(`db.get calls: ${getSpy.mock.calls.length}`);

        expect(getSpy).toHaveBeenCalledTimes(PAGE_SIZE);
        expect(result.length).toBe(PAGE_SIZE);
        expect(result[0]).toHaveProperty('user');
    });
});
