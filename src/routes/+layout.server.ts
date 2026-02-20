import { redirect } from '@sveltejs/kit';
import { createRouteMatcher } from '$lib/primitives/utils/routeMatcher';
import { PUBLIC_ROUTES } from '$lib/constants/routes';
import {
	createConvexHttpClient,
	getAuthState
} from '@mmailaender/convex-better-auth-svelte/sveltekit';
import type { LayoutServerLoad } from './$types';
import { api } from '../convex/_generated/api';
import { AUTH_CONSTANTS } from '../convex/auth.constants';
import { createAuth } from '../convex/auth';
import { PUBLIC_CONVEX_URL } from '$env/static/public';

export const load = (async (event) => {
	try {
		const { locals, cookies, url, fetch } = event;
		const authState = await getAuthState(createAuth, cookies);
		const token = locals.token;

		if (!token) return { authState, initialData: undefined };

		const client = createConvexHttpClient({
			token,
			convexUrl: PUBLIC_CONVEX_URL,
			options: { fetch } as any
		});
		const orgs = AUTH_CONSTANTS.organizations;

		// Use a more resilient approach for initial data fetching.
		// If any individual query fails, we still want to return what we have.
		let activeUser = null;
		let activeOrganization = null;
		let role = null;

		try {
			// Fetch active user - this is essential for auth protection below
			activeUser = await client.query(api.users.queries.getActiveUser);

			if (activeUser && orgs) {
				// Fetch organization data in parallel
				const [orgResult, roleResult] = await Promise.all([
					client.query(api.organizations.queries.getActiveOrganization).catch(() => null),
					client.query(api.organizations.queries.getOrganizationRole, {}).catch(() => null)
				]);
				activeOrganization = orgResult;
				role = roleResult;
			}
		} catch (e) {
			console.error('CONVEX QUERY ERROR IN LAYOUT:', e);
		}

		/* --------------------------------------------------------- */
		/* ------------------ auth protection ---------------------- */
		/* --------------------------------------------------------- */

		const isPublic = createRouteMatcher(PUBLIC_ROUTES);

		// If the user has a token but the API returned no user (activeUser is null/undefined),
		// it means the session is invalid or the user was deleted/banned.
		// We must force a logout/redirect to signin for protected routes.
		if (!isPublic(url.pathname) && !activeUser) {
			throw redirect(307, '/signin');
		}

		return {
			authState,
			initialData: {
				activeUser,
				activeOrganization,
				role: role ?? undefined
			}
		};
	} catch (error) {
		if (error instanceof Error && (error as any).status >= 300 && (error as any).status < 400) {
			throw error;
		}
		console.error('SERVER LOAD ERROR:', error);
		throw error;
	}
}) satisfies LayoutServerLoad;
