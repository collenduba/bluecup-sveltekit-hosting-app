<script lang="ts">
	import { useQuery } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import DataView from '$lib/primitives/ui/data-view/DataView.svelte';
	import CreateProduct from '$lib/admin/ui/billing/CreateProduct.svelte';
	import { Button } from '$lib/primitives/ui/button';
	import { Plus } from '@lucide/svelte';

	const productsQuery = useQuery(api.admin.listProducts, {});
	let showCreateForm = $state(false);

	const columns = [
		{ id: 'name', header: 'Product Name', accessorKey: 'name' },
		{ id: 'description', header: 'Description', accessorKey: 'description' },
		{ id: 'pricing', header: 'Pricing', cell: pricingCell },
		{ id: 'status', header: 'Status', cell: statusCell }
	];
</script>

{#snippet pricingCell(product: any)}
	{@const price = product.prices?.[0]}
	{#if !price}
		<span class="text-slate-400">No price set</span>
	{:else}
		{@const amount = (price.unitAmount / 100).toLocaleString('en-US', {
			style: 'currency',
			currency: price.currency
		})}
		<span class="font-medium text-slate-900 dark:text-white">{amount}</span>
		<span class="text-xs text-slate-500 uppercase ml-1">/ {price.type === 'recurring' ? price.interval : 'one-time'}</span>
	{/if}
{/snippet}

{#snippet statusCell(product: any)}
	{#if product.active}
		<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
			Active
		</span>
	{:else}
		<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400">
			Inactive
		</span>
	{/if}
{/snippet}

<div class="flex flex-col gap-6 p-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold tracking-tight">Product Management</h1>
			<p class="text-slate-500 dark:text-[#9db9ad] text-sm mt-1">Manage your product catalog and Stripe synchronization.</p>
		</div>
		<Button onclick={() => (showCreateForm = !showCreateForm)}>
			<Plus class="mr-2 h-4 w-4" />
			{showCreateForm ? 'Cancel' : 'Add Product'}
		</Button>
	</div>

	{#if showCreateForm}
		<div class="rounded-xl border border-slate-200 dark:border-[#283932] bg-white dark:bg-[#1A2C24] p-6 shadow-sm animate-in fade-in slide-in-from-top-4">
			<h2 class="text-lg font-bold mb-4">Create New Product</h2>
			<CreateProduct onSuccessfulCreate={() => (showCreateForm = false)} />
		</div>
	{/if}

	<div class="rounded-xl border border-slate-200 dark:border-[#283932] bg-white dark:bg-[#1A2C24] p-6 shadow-sm">
		<DataView
			data={productsQuery.data || []}
			{columns}
			loading={productsQuery.isLoading}
			error={productsQuery.error}
		/>
	</div>
</div>
