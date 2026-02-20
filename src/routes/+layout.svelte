<script lang="ts">
	import './layout.css';
	import { ModeWatcher } from 'mode-watcher';
	import { Toaster } from 'svelte-sonner';
	import { createSvelteAuthClient } from '@mmailaender/convex-better-auth-svelte/svelte';
	import { authClient } from '$lib/auth/api/auth-client';
	import { PUBLIC_CONVEX_URL } from '$env/static/public';
	import { createRouteMatcher } from '$lib/primitives/utils/routeMatcher.js';
	import { page } from '$app/stores';
	import { PUBLIC_ROUTES } from '$lib/constants/routes';
	import { api } from '$convex/_generated/api';
	import type { FunctionReturnType } from 'convex/server';
	import AuthDialogProvider from '$lib/auth/ui/AuthDialogProvider.svelte';

	let { data, children } = $props();

	type GetActiveUserType = FunctionReturnType<typeof api.users.queries.getActiveUser>;
	type GetActiveOrganizationType = FunctionReturnType<
		typeof api.organizations.queries.getActiveOrganization
	>;

	// Initialize Convex client with URL
	createSvelteAuthClient({
		authClient,
		convexUrl: PUBLIC_CONVEX_URL,
		getServerState: () => data.authState
	});

	// Route matcher
	const isPublicRoute = createRouteMatcher(PUBLIC_ROUTES);
	const isPublic = $derived(isPublicRoute($page.url.pathname));

	const activeUser = $derived(data.initialData?.activeUser as GetActiveUserType);
	const activeOrganization = $derived(
		(data.initialData as any)?.activeOrganization as GetActiveOrganizationType
	);
</script>

<ModeWatcher />
<Toaster position="top-center" />

<AuthDialogProvider initialData={data.initialData}>
	{@render children()}
</AuthDialogProvider>
