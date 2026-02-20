<script lang="ts">
	import { page } from '$app/state';
    import ChevronRight from '@lucide/svelte/icons/chevron-right';
    import Home from '@lucide/svelte/icons/home';

	interface Crumb {
		label: string;
		href: string;
	}

	const crumbs = $derived(() => {
		const path = page.url.pathname;
		const parts = path.split('/').filter(Boolean);
		const result: Crumb[] = [];

		let currentPath = '';
		parts.forEach((part, index) => {
			currentPath += `/${part}`;
			// Capitalize and replace hyphens/underscores
			const label = part
				.replace(/[-_]/g, ' ')
				.replace(/\b\w/g, (l) => l.toUpperCase());
			
			result.push({ label, href: currentPath });
		});

		return result;
	});
</script>

<nav class="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400 mb-4 px-3 py-2 rounded-lg bg-glass-surface-xs dark:bg-glass-surface-xs-dark border border-glass-border-light dark:border-glass-border-dark backdrop-blur-sm" aria-label="Breadcrumb">
	<a href="/" class="hover:text-slate-900 dark:hover:text-white transition-colors hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark rounded p-1">
		<Home class="size-4" />
	</a>

	{#each crumbs() as crumb, i}
		<ChevronRight class="size-4 shrink-0" />
		{#if i === crumbs().length - 1}
			<span class="font-medium text-slate-900 dark:text-white truncate px-1">
				{crumb.label}
			</span>
		{:else}
			<a href={crumb.href} class="hover:text-slate-900 dark:hover:text-white transition-colors truncate hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark rounded px-1 py-0.5">
				{crumb.label}
			</a>
		{/if}
	{/each}
</nav>
