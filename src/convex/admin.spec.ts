import { describe, it, expect, vi, beforeEach } from 'vitest';
import { deleteUserHandler } from './admin';
import { createAuth } from './auth';

// Mock auth module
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

// Mock generated API components
vi.mock('./_generated/api', () => ({
	components: {
		betterAuth: {
			organization: {
				deleteUser: 'mockDeleteUserFunction'
			}
		}
	}
}));

describe('deleteUserHandler', () => {
	let ctx: any;

	beforeEach(() => {
		process.env.ADMIN_EMAILS = 'admin@example.com';
		ctx = {
			db: {
				get: vi.fn(),
				delete: vi.fn(),
				query: vi.fn().mockReturnValue({
					withIndex: vi.fn().mockReturnValue({
						collect: vi.fn().mockImplementation(async () => {
							// Default return empty array
							return [];
						})
					})
				})
			},
			storage: {
				delete: vi.fn()
			}
			// runMutation is removed
		};
	});

	it('should delete user image from storage if present', async () => {
		const userWithImage = {
			_id: 'user:123',
			email: 'test@example.com',
			imageId: 'storage:abc',
			name: 'Test User'
		};

		ctx.db.get.mockResolvedValue(userWithImage);

		await deleteUserHandler(ctx, { userId: 'user:123' as any });

		expect(ctx.storage.delete).toHaveBeenCalledWith('storage:abc');
	});

	it('should call Better Auth API to delete the user', async () => {
		const user = {
			_id: 'user:123',
			email: 'test@example.com',
			name: 'Test User'
		};

		ctx.db.get.mockResolvedValue(user);

		await deleteUserHandler(ctx, { userId: 'user:123' as any });

		// Verify Better Auth API was called
		const auth = createAuth(ctx);
		expect((auth.api as any).admin.removeUser).toHaveBeenCalledWith(
			expect.objectContaining({
				body: { userId: 'user:123' }
			})
		);
	});
});
