import { page } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import AdminSidebar from './AdminSidebar.svelte';

// Mock convex-svelte
vi.mock('convex-svelte', () => ({
	useQuery: vi.fn().mockReturnValue({
		data: {
			role: 'admin',
			permissions: ['admin:*']
		},
		isLoading: false,
		error: null
	}),
	useConvexClient: vi.fn()
}));

// Mock @mmailaender/convex-better-auth-svelte/svelte
vi.mock('@mmailaender/convex-better-auth-svelte/svelte', () => ({
	useAuth: vi.fn().mockReturnValue({
		isAuthenticated: true,
		user: { _id: 'admin:123', role: 'admin', email: 'admin@example.com', name: 'Test Admin' }
	})
}));

// Mock $app/stores
vi.mock('$app/stores', () => ({
	page: {
		subscribe: (fn: any) => {
			fn({
				url: new URL('http://localhost:3000/admin'),
				data: {
					initialData: {
						activeUser: {
							name: 'Test Admin',
							email: 'admin@example.com',
							isAdmin: true
						}
					}
				}
			});
			return () => {};
		}
	}
}));

// Mock $lib/auth/api/auth-client
vi.mock('$lib/auth/api/auth-client', () => ({
	authClient: {
		signOut: vi.fn().mockResolvedValue(undefined)
	}
}));

describe('AdminSidebar.svelte', () => {
	describe('rendering', () => {
		it('should render sidebar element', async () => {
			render(AdminSidebar, { props: { data: { initialData: {} } } as any });

			const sidebar = page.getByRole('complementary');
			await expect.element(sidebar).toBeInTheDocument();
		});

		it('should render branding section', async () => {
			render(AdminSidebar, { props: { data: { initialData: {} } } as any });

			await expect.element(page.getByText('Admin Space')).toBeInTheDocument();
			await expect.element(page.getByText('Global Control')).toBeInTheDocument();
		});

		it('should render Dashboard navigation link', async () => {
			render(AdminSidebar, { props: { data: { initialData: {} } } as any });

			await expect.element(page.getByText('Dashboard')).toBeInTheDocument();
		});

		it('should render toggle button', async () => {
			render(AdminSidebar, { props: { data: { initialData: {} } } as any });

			// Toggle button is the first button (has collapse/expand functionality)
			const toggleButton = page.getByRole('button').first();
			await expect.element(toggleButton).toBeInTheDocument();
		});

		it('should render Announcements link', async () => {
			render(AdminSidebar, { props: { data: { initialData: {} } } as any });

			await expect.element(page.getByText('Announcements')).toBeInTheDocument();
		});

		it('should render Billing link', async () => {
			render(AdminSidebar, { props: { data: { initialData: {} } } as any });

			await expect.element(page.getByText('Billing')).toBeInTheDocument();
		});

		it('should render Global Settings link', async () => {
			render(AdminSidebar, { props: { data: { initialData: {} } } as any });

			await expect.element(page.getByText('Global Settings')).toBeInTheDocument();
		});

		it('should render Support link', async () => {
			render(AdminSidebar, { props: { data: { initialData: {} } } as any });

			await expect.element(page.getByText('Support')).toBeInTheDocument();
		});

		it('should render user info section', async () => {
			render(AdminSidebar, { props: { data: { initialData: {} } } as any });

			await expect.element(page.getByText('Test Admin')).toBeInTheDocument();
			await expect.element(page.getByText('Platform Administrator')).toBeInTheDocument();
		});
	});

	describe('active states', () => {
		it('should highlight active Dashboard navigation item', async () => {
			render(AdminSidebar, { props: { data: { initialData: {} } } as any });

			// Dashboard should be active on /admin
			const dashboardLink = page.getByRole('link', { name: 'Dashboard' });
			await expect.element(dashboardLink).toHaveClass(/bg-primary\/20/);
		});
	});

	describe('collapsed state', () => {
		it('should display sidebar with default width', async () => {
			render(AdminSidebar, { props: { data: { initialData: {} } } as any });

			const sidebar = page.getByRole('complementary');
			await expect.element(sidebar).toHaveClass(/w-64/);
		});
	});
});
