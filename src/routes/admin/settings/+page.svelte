<script lang="ts">
	import type { PageProps } from './$types';
	import { Shield, Flag, Bell, Globe } from '@lucide/svelte';
	import { useAdminPermissions } from '$lib/admin/utils/auth.svelte';

	let { data }: PageProps = $props();
	const adminAuth = useAdminPermissions();

	const categories = $derived([
		...(adminAuth.isSuperAdmin
		? [{
			title: 'Roles & Permissions',
			description: 'Manage administrative roles and their granular permissions.',
			href: '/admin/settings/roles',
			icon: Shield,
			color: 'text-purple-500',
			bg: 'bg-purple-500/10'
		}] : []),
		{
			title: 'Feature Flags',
			description: 'Toggle platform features for specific users or organizations.',
			href: '/admin/settings/feature-flags',
			icon: Flag,
			color: 'text-blue-500',
			bg: 'bg-blue-500/10'
		}
	]);
</script>

<div class="flex flex-col gap-6">
	<div>
		<h1 class="text-2xl font-bold tracking-tight">Global Settings</h1>
		<p class="text-sm text-slate-500">Configure platform-wide settings and administrative controls.</p>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
		{#each categories as category}
			<a
				href={category.href}
				class="group flex flex-col gap-4 p-6 rounded-xl border border-slate-200 dark:border-slate-800 glass-surface-md dark:glass-surface-md-dark backdrop-blur-md shadow-glass-sm transition-all hover:border-primary/20 hover:shadow-glass-md dark:hover:border-primary/40"
			>
				<div class={`size-12 rounded-lg ${category.bg} flex items-center justify-center ${category.color}`}>
					<category.icon size={24} />
				</div>
				<div>
					<h3 class="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
						{category.title}
					</h3>
					<p class="text-sm text-slate-500 mt-1">{category.description}</p>
				</div>
			</a>
		{/each}
	</div>
</div>
