import { describe, it, expect, vi } from 'vitest';
import { listApiKeysHandler } from './queries';
import { authComponent } from '../auth';
import type { QueryCtx } from '../_generated/server';

vi.mock('../auth', () => ({
	authComponent: {
		safeGetAuthUser: vi.fn()
	}
}));

describe('listApiKeys', () => {
	it('returns paginated api keys for the user', async () => {
		const mockUser = { _id: 'user123' };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
		vi.mocked(authComponent.safeGetAuthUser).mockResolvedValue(mockUser as any);

		const mockApiKeys = [{ id: 'key1' }, { id: 'key2' }];
		const mockPaginationResult = {
			page: mockApiKeys,
			isDone: true,
			continueCursor: 'cursor123'
		};

		const mockDbQuery = {
			withIndex: vi.fn().mockReturnThis(),
			paginate: vi.fn().mockResolvedValue(mockPaginationResult)
		};

		const mockCtx = {
			db: {
				query: vi.fn().mockReturnValue(mockDbQuery)
			}
		} as unknown as QueryCtx;

		const paginationOpts = { numItems: 10, cursor: null };
		const result = await listApiKeysHandler(mockCtx, { paginationOpts });

		expect(authComponent.safeGetAuthUser).toHaveBeenCalledWith(mockCtx);
		expect(mockCtx.db.query).toHaveBeenCalledWith('apikey');
		expect(mockDbQuery.withIndex).toHaveBeenCalledWith('userId', expect.any(Function));
		expect(mockDbQuery.paginate).toHaveBeenCalledWith(paginationOpts);
		expect(result).toEqual(mockPaginationResult);
	});
});
