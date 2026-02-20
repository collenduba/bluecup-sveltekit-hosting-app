import { describe, it, expect, vi } from 'vitest';
import { listUsersHandler } from './user';

describe('listUsersHandler', () => {
	it('should paginate users instead of returning all of them', async () => {
		// Mock data
		const mockUsers = [
			{ _id: 'user:1', name: 'User 1' },
			{ _id: 'user:2', name: 'User 2' }
		];

		// Spies
		const collectMock = vi.fn().mockResolvedValue(mockUsers);
		const paginateMock = vi.fn().mockResolvedValue({
			page: mockUsers,
			isDone: true,
			continueCursor: 'cursor',
			splitCursor: null
		});
		const takeMock = vi.fn().mockResolvedValue(mockUsers);

		const orderMock = vi.fn().mockReturnValue({
			collect: collectMock,
			paginate: paginateMock,
			take: takeMock
		});

		// Mock the query chain: db.query('user').order('desc')...
		const queryResultMock = {
			order: orderMock
		};
		const queryMock = vi.fn().mockReturnValue(queryResultMock);

		const ctx = {
			db: {
				query: queryMock
			}
		};

		const args = {
			limit: 10
		};

		// Call the handler
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
        const result = await listUsersHandler(ctx as any, args);

		// Assertions for OPTIMIZED behavior
		expect(queryMock).toHaveBeenCalledWith('user');
		// The implementation calls .order('desc')
		expect(orderMock).toHaveBeenCalledWith('desc');

		// Verify take was called with correct args
		expect(takeMock).toHaveBeenCalledWith(args.limit);

		// Verify paginate was NOT called
		expect(paginateMock).not.toHaveBeenCalled();

		// Verify result is the mock array
		expect(result).toEqual(mockUsers);
	});
});
