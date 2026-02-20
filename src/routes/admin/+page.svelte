<script lang="ts">
	import type { PageProps } from './$types';
	import { useQuery } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { Loader2 } from '@lucide/svelte';
	import DataView from '$lib/primitives/ui/data-view/DataView.svelte';

	let { data }: PageProps = $props();

	const stats = useQuery(api.admin.getDashboardData, {});

	function formatCurrency(value: number) {
		return new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: 'USD'
		}).format(value);
	}

	function formatDate(timestamp: number) {
		return new Date(timestamp).toLocaleDateString('en-US', {
			month: 'short',
			day: '2-digit',
			year: 'numeric'
		});
	}

	function getInitials(name: string) {
		return name
			.split(' ')
			.map((n) => n[0])
			.join('')
			.toUpperCase()
			.substring(0, 2);
	}
</script>

{#snippet orgCell(org: any)}
	<div class="flex items-center gap-3">
		<div
			class="size-8 rounded bg-primary/20 flex items-center justify-center font-bold text-primary text-xs"
		>
			{getInitials(org.name)}
		</div>
		<div>
			<p class="text-sm font-bold">{org.name}</p>
			<p class="text-[10px] text-slate-500">{org.slug}.saas.com</p>
		</div>
	</div>
{/snippet}

{#snippet planCell(org: any)}
	<span
		class="px-2 py-1 rounded text-[10px] font-bold bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
		>{(org.plans && org.plans[0]) || 'Starter'}</span
	>
{/snippet}

{#snippet healthCell()}
	<div class="flex items-center gap-1.5">
		<div class="size-2 rounded-full bg-success"></div>
		<span class="text-sm font-medium">Healthy</span>
	</div>
{/snippet}

{#snippet createdCell(org: any)}
	{formatDate(org.createdAt)}
{/snippet}

{#if stats.isLoading}
	<div class="flex h-[60vh] items-center justify-center">
		<Loader2 class="h-8 w-8 animate-spin text-primary" />
	</div>
{:else if stats.error}
	<div class="p-8 text-center">
		<p class="text-danger font-medium">Error loading dashboard data</p>
		<p class="text-sm text-slate-500 mt-2">{stats.error.message}</p>
	</div>
{:else if stats.data}
	{@const d = stats.data}
	<!-- KPIs -->
	<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
		<div
			class="glass-surface-md dark:glass-surface-md-dark backdrop-blur-md border border-slate-200 dark:border-slate-800 p-6 rounded-xl shadow-glass-sm"
		>
			<div class="flex justify-between items-start">
				<p class="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Revenue</p>
				{#if d.revenueChange !== 0}
					<span
						class="bg-success/10 text-success text-[10px] font-bold px-2 py-0.5 rounded-full"
						>{d.revenueChange > 0 ? '+' : ''}{d.revenueChange}%</span
					>
				{/if}
			</div>
			<p class="text-3xl font-bold mt-2 text-slate-900 dark:text-white">{formatCurrency(d.totalRevenue)}</p>
			<p class="text-xs text-slate-400 mt-4 flex items-center gap-1">
				<span class="material-symbols-outlined text-[14px]">calendar_today</span>
				Since last month
			</p>
		</div>
		<div
			class="glass-surface-md dark:glass-surface-md-dark backdrop-blur-md border border-slate-200 dark:border-slate-800 p-6 rounded-xl shadow-glass-sm"
		>
			<div class="flex justify-between items-start">
				<p class="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Tenants</p>
				{#if d.tenantsChange !== 0}
					<span
						class="bg-success/10 text-success text-[10px] font-bold px-2 py-0.5 rounded-full"
						>{d.tenantsChange > 0 ? '+' : ''}{d.tenantsChange}%</span
					>
				{/if}
			</div>
			<p class="text-3xl font-bold mt-2 text-slate-900 dark:text-white">{d.totalOrganizations.toLocaleString()}</p>
			<p class="text-xs text-slate-400 mt-4 flex items-center gap-1">
				<span class="material-symbols-outlined text-[14px]">trending_up</span>
				Real-time count
			</p>
		</div>
		<div
			class="glass-surface-md dark:glass-surface-md-dark backdrop-blur-md border border-slate-200 dark:border-slate-800 p-6 rounded-xl shadow-glass-sm"
		>
			<div class="flex justify-between items-start">
				<p class="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Users</p>
				<span class="text-slate-400 text-[10px] font-bold px-2 py-0.5 rounded-full">Platform</span>
			</div>
			<p class="text-3xl font-bold mt-2 text-slate-900 dark:text-white">{d.totalUsers.toLocaleString()}</p>
			<div class="mt-4 flex gap-0.5">
				<div class="h-1 flex-1 bg-success rounded-full"></div>
				<div class="h-1 flex-1 bg-success rounded-full"></div>
				<div class="h-1 flex-1 bg-success rounded-full"></div>
				<div class="h-1 flex-1 bg-success rounded-full"></div>
				<div class="h-1 flex-1 bg-success rounded-full"></div>
				<div class="h-1 flex-1 bg-success rounded-full"></div>
				<div class="h-1 flex-1 bg-success rounded-full"></div>
			</div>
		</div>
	</div>

	<!-- Section Table Header -->
	<div class="flex flex-col gap-4">
		<DataView
			data={d.recentOrganizations}
			columns={[
				{
					id: 'org',
					header: 'Organization',
					cell: orgCell
				},
				{
					id: 'health',
					header: 'Health',
					cell: healthCell
				},
				{ id: 'members', header: 'Active Users', accessorKey: 'memberCount' },
				{
					id: 'created',
					header: 'Created',
					cell: createdCell
				}
			]}
			onItemClick={(org) => (window.location.href = `/admin/organizations/${org._id}`)}
		/>
	</div>

	<!-- Bottom Stats Grid -->
	<div class="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-8">
		<!-- Logs Peek -->
		<div
			class="glass-surface-md dark:glass-surface-md-dark backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-glass-sm"
		>
			<div
				class="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-glass-surface-xs dark:bg-glass-surface-xs-dark"
			>
				<h3 class="font-bold text-sm text-slate-900 dark:text-white">System Events</h3>
				<a class="text-primary text-[10px] font-bold uppercase tracking-wide" href="/admin/logs">View All</a>
			</div>
			<div class="p-4 space-y-4">
				{#each d.recentOrganizations as org}
					<div class="flex gap-3">
						<div class="size-1.5 rounded-full bg-success mt-1.5"></div>
						<div>
							<p class="text-xs font-medium text-slate-900 dark:text-white">Tenant Created: {org.name}</p>
							<p class="text-[10px] text-slate-500">
								{formatDate(org.createdAt)} • ID: {org._id.substring(0, 8)}
							</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
{/if}

