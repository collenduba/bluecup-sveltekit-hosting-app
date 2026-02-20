import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getLogs, getPerformanceMetrics } from './admin';
import { authComponent } from './auth';

// Mock the auth module
vi.mock('./auth', async (importOriginal) => {
	const actual = (await importOriginal()) as any;
	return {
		...actual,
		authComponent: {
			safeGetAuthUser: vi.fn(),
			getHeaders: vi.fn()
		}
	};
});

describe('Admin Monitoring Queries', () => {
	const mockAdminUser = {
		_id: 'user:admin',
		email: 'admin@example.com',
		role: 'admin'
	};

	beforeEach(() => {
		vi.resetAllMocks();
		process.env.ADMIN_EMAILS = 'admin@example.com';
	});

	describe('getLogs', () => {
		it('should fetch paginated logs for admin users', async () => {
			(authComponent.safeGetAuthUser as any).mockResolvedValue(mockAdminUser);

			const mockLogs = [
				{ _id: 'log1', level: 'info', service: 'auth', timestamp: 100 },
				{ _id: 'log2', level: 'error', service: 'db', timestamp: 200 }
			];

			const mockCtx = {
				db: {
					query: vi.fn().mockReturnValue({
						withIndex: vi.fn().mockReturnThis(),
						order: vi.fn().mockReturnThis(),
						paginate: vi.fn().mockResolvedValue({
							page: mockLogs,
							isDone: true,
							continueCursor: ''
						})
					})
				}
			} as any;

			const result = await (getLogs as any)._handler(mockCtx, {
				paginationOpts: { numItems: 5, cursor: null }
			});

			expect(result.page).toEqual(mockLogs);
			expect(mockCtx.db.query).toHaveBeenCalledWith('audit_logs');
		});

		it('should support full-text search', async () => {
			(authComponent.safeGetAuthUser as any).mockResolvedValue(mockAdminUser);

			const mockCtx = {
				db: {
					query: vi.fn().mockReturnValue({
						withSearchIndex: vi.fn().mockReturnValue({
							paginate: vi.fn().mockResolvedValue({
								page: [{ _id: 'log1', message: 'search match' }],
								isDone: true,
								continueCursor: ''
							})
						})
					})
				}
			} as any;

			const result = await (getLogs as any)._handler(mockCtx, {
				search: 'match',
				paginationOpts: { numItems: 5, cursor: null }
			});

			expect(result.page[0].message).toBe('search match');
			expect(mockCtx.db.query).toHaveBeenCalledWith('audit_logs');
		});

		it('should deny access to non-admin users', async () => {
			(authComponent.safeGetAuthUser as any).mockResolvedValue({
				_id: 'user:regular',
				email: 'user@example.com'
			});

			const mockCtx = {} as any;

			await expect(
				(getLogs as any)._handler(mockCtx, {
					paginationOpts: { numItems: 5, cursor: null }
				})
			).rejects.toThrow('Unauthorized: User is not an admin');
		});
	});

	describe('getPerformanceMetrics', () => {
		it('should return metrics for admin users', async () => {
			(authComponent.safeGetAuthUser as any).mockResolvedValue(mockAdminUser);

			const mockCtx = {} as any;
			const result = await (getPerformanceMetrics as any)._handler(mockCtx, {});

			expect(result).toHaveProperty('latency');
			expect(result).toHaveProperty('errorRates');
			expect(result).toHaveProperty('usage');
			expect(Array.isArray(result.latency)).toBe(true);
		});

		it('should deny access to non-admin users', async () => {
			(authComponent.safeGetAuthUser as any).mockResolvedValue({
				_id: 'user:regular',
				email: 'user@example.com'
			});

			const mockCtx = {} as any;

			await expect((getPerformanceMetrics as any)._handler(mockCtx, {})).rejects.toThrow(
				'Unauthorized: User is not an admin'
			);
		});
	});
});
