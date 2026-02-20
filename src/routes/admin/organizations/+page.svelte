<script lang="ts">
	import { useQuery } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { goto } from '$app/navigation';
	import DataView from '$lib/primitives/ui/data-view/DataView.svelte';
	import type { Column, PaginationMetadata } from '$lib/primitives/ui/data-view/types.js';

	let cursor = $state<string | null>(null);
	let searchQuery = $state('');
	let sortConfig = $state<{ id: string; direction: 'asc' | 'desc' | null }>({ id: 'createdAt', direction: 'desc' });
	const ORGS_PER_PAGE = 20;

	const listOrgsQuery = useQuery(api.admin.listOrganizations, () => ({
		paginationOpts: {
			numItems: ORGS_PER_PAGE,
			cursor: cursor
		},
		search: searchQuery,
		sortField: sortConfig.id,
		sortDirection: sortConfig.direction
	}));

	const pagination = $derived(
		listOrgsQuery.data
			? ({
					total: listOrgsQuery.data.page.length,
					page: cursor ? 2 : 1,
					pageSize: ORGS_PER_PAGE,
					totalPages: listOrgsQuery.data.isDone ? (cursor ? 2 : 1) : 10
				} as PaginationMetadata)
			: undefined
	);

	function handlePageChange(page: number) {
		if (page > 1 && listOrgsQuery.data && !listOrgsQuery.data.isDone) {
			cursor = listOrgsQuery.data.continueCursor;
		} else {
			cursor = null;
		}
	}

	function handleSearch(query: string) {
		searchQuery = query;
		cursor = null;
	}

	function handleSortChange(id: string, direction: 'asc' | 'desc' | null) {
		sortConfig = { id, direction };
		cursor = null;
	}

	function handleOrgClick(orgId: string) {
		goto(`/admin/organizations/${orgId}`);
	}
</script>

{#snippet actionCell(org: any)}
	<button
		class="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2"
		onclick={(e) => { e.stopPropagation(); handleOrgClick(org._id); }}
	>
		View
	</button>
{/snippet}

{#snippet dateCell(org: any)}
	{new Date(org.createdAt).toLocaleDateString()}
{/snippet}

<div class="space-y-6">
	<DataView
		data={listOrgsQuery.data?.page || []}
		columns={[
			{ id: 'name', header: 'Name', accessorKey: 'name', sortable: true },
			{ id: 'slug', header: 'Slug', accessorKey: 'slug', sortable: true },
			{ id: 'createdAt', header: 'Created', accessorKey: 'createdAt', cell: dateCell, sortable: true },
			{ id: 'actions', header: 'Actions', cell: actionCell }
		]}
		loading={listOrgsQuery.isLoading}
		error={listOrgsQuery.error}
		{pagination}
		onPageChange={handlePageChange}
		onSearch={handleSearch}
		onSortChange={handleSortChange}
		onItemClick={(org) => handleOrgClick(org._id)}
	/>
</div>
