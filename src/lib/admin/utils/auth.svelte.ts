import { useQuery } from 'convex-svelte';
import { api } from '$convex/_generated/api';
import { ADMIN_PERMISSIONS } from '$convex/schema';

export function useAdminPermissions() {
	const query = useQuery(api.admin.getMyAdminPermissions, {});

	return {
		get isLoading() {
			return query.isLoading;
		},
		get permissions() {
			return query.data?.permissions || [];
		},
		get isSuperAdmin() {
			return query.data?.isSuperAdmin || false;
		},
		has(permission: string) {
			if (query.data?.isSuperAdmin) return true;
			return query.data?.permissions?.includes(permission) || false;
		}
	};
}
