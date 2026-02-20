<script lang="ts">
	import AdminSidebar from '$lib/components/navigation/AdminSidebar.svelte';
    import AdminHeader from '$lib/components/navigation/AdminHeader.svelte';
    import Breadcrumbs from '$lib/components/navigation/Breadcrumbs.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
    let scrollContainer: HTMLElement | undefined = $state();
</script>

<div class="flex h-screen overflow-hidden text-slate-900 dark:text-slate-100 bg-background-light dark:bg-background-dark">
	<AdminSidebar />
	<main class="flex-1 flex flex-col overflow-hidden">
        <AdminHeader {scrollContainer} />
		<div bind:this={scrollContainer} class="flex-1 overflow-y-auto p-8 space-y-6">
            <Breadcrumbs />
			{@render children()}
		</div>
	</main>
</div>
