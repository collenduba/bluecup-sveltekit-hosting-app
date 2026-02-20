<script lang="ts">
	import TenantSidebar from '$lib/components/navigation/TenantSidebar.svelte';
    import TenantHeader from '$lib/components/navigation/TenantHeader.svelte';
    import Breadcrumbs from '$lib/components/navigation/Breadcrumbs.svelte';
	import type { LayoutProps } from './$types';
    import { page } from '$app/state';
	import { useQuery } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { useAuth } from '@mmailaender/convex-better-auth-svelte/svelte';

	let { data, children }: LayoutProps = $props();
    let scrollContainer: HTMLElement | undefined = $state();

	const auth = useAuth();
	const activeOrganizationResponse = useQuery(
		api.organizations.queries.getActiveOrganization,
		() => (auth.isAuthenticated ? {} : 'skip')
	);
</script>

<div class="flex h-screen overflow-hidden text-slate-900 dark:text-slate-100 bg-background-light dark:bg-background-dark font-display">
	<TenantSidebar />
	<main 
        bind:this={scrollContainer}
        class="flex-1 flex flex-col overflow-y-auto bg-background-light dark:bg-background-dark"
    >
        <TenantHeader {scrollContainer} />
        <div class="flex-1 p-8 space-y-6">
            <Breadcrumbs />
		    {@render children()}
        </div>
	</main>
</div>
