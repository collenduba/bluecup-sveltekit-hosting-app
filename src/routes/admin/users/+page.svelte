<script lang="ts">
	import { useQuery } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { goto } from '$app/navigation';
	import DataView from '$lib/primitives/ui/data-view/DataView.svelte';
	import type { Column, PaginationMetadata } from '$lib/primitives/ui/data-view/types.js';

	let cursor = $state<string | null>(null);
	let searchQuery = $state('');
	let sortConfig = $state<{ id: string; direction: 'asc' | 'desc' | null }>({ id: 'joined', direction: 'desc' });
	const USERS_PER_PAGE = 20;

	const listUsersQuery = useQuery(api.admin.listUsers, () => ({
		paginationOpts: {
			numItems: USERS_PER_PAGE,
			cursor: cursor
		},
		search: searchQuery,
		sortField: sortConfig.id,
		sortDirection: sortConfig.direction
	}));

	const pagination = $derived(
		listUsersQuery.data
			? ({
					total: listUsersQuery.data.page.length, // Simplified for now
					page: cursor ? 2 : 1, // Simplified
					pageSize: USERS_PER_PAGE,
					totalPages: listUsersQuery.data.isDone ? (cursor ? 2 : 1) : 10 // Placeholder
				} as PaginationMetadata)
			: undefined
	);

	function handleRowClick(userId: string) {
		goto(`/admin/users/${userId}`);
	}

	function handlePageChange(page: number) {
		if (page > 1 && listUsersQuery.data && !listUsersQuery.data.isDone) {
			cursor = listUsersQuery.data.continueCursor;
		} else {
			cursor = null;
		}
	}

	function handleSearch(query: string) {
		searchQuery = query;
		cursor = null; // Reset to first page
	}

	function handleSortChange(id: string, direction: 'asc' | 'desc' | null) {
		sortConfig = { id, direction };
		cursor = null; // Reset to first page
	}
</script>

{#snippet userCell(user: any)}
	<div class="flex items-center gap-3">
		{#if user.image}
			<div
				class="size-9 rounded-full bg-cover bg-center shadow-sm ring-2 ring-white dark:ring-slate-900"
				style="background-image: url('{user.image}');"
			></div>
		{:else}
			<div
				class="flex size-9 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-500 dark:bg-slate-700 dark:text-slate-400"
			>
				{user.name ? user.name.charAt(0).toUpperCase() : '?'}
			</div>
		{/if}
		<div class="flex flex-col">
			<span class="text-sm font-bold dark:text-white">{user.name || 'No Name'}</span>
			<span class="text-xs text-slate-500 dark:text-slate-400">{user.email}</span>
		</div>
	</div>
{/snippet}

{#snippet roleCell(user: any)}
	{#if user.isPlatformOperator}
		<span
			class="inline-flex items-center gap-1 rounded-full border border-purple-100 bg-purple-50 px-2.5 py-1 text-[10px] font-black tracking-wider text-purple-600 uppercase dark:border-purple-500/20 dark:bg-purple-500/10 dark:text-purple-400"
		>
			<span class="material-symbols-outlined text-[14px]">admin_panel_settings</span>
			Operator
		</span>
	{:else}
		<span class="text-sm text-slate-500 dark:text-slate-400">User</span>
	{/if}
{/snippet}

{#snippet joinedCell(user: any)}
	<span class="text-sm font-medium text-slate-700 dark:text-slate-300">
		{new Date(user.createdAt).toLocaleDateString()}
	</span>
{/snippet}

<div class="mt-6">
	<DataView
		data={listUsersQuery.data?.page || []}
		columns={[
			{ id: 'name', header: 'Name & Email', accessorKey: 'name', cell: userCell, sortable: true },
			{ id: 'role', header: 'Platform Role', accessorKey: 'isPlatformOperator', cell: roleCell, sortable: true },
			{ id: 'joined', header: 'Joined', accessorKey: 'createdAt', cell: joinedCell, sortable: true }
		]}
		loading={listUsersQuery.isLoading}
		error={listUsersQuery.error}
		{pagination}
		onPageChange={handlePageChange}
		onSearch={handleSearch}
		onSortChange={handleSortChange}
		onItemClick={(user) => handleRowClick(user._id)}
		kanbanColumnKey="isPlatformOperator"
	/>
</div>
