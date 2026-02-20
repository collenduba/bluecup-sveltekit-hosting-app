<script lang="ts">
	import type { DataViewProps } from './types.js';
	import TableView from './TableView.svelte';
	import ListView from './ListView.svelte';
	import CardView from './CardView.svelte';
	import KanbanView from './KanbanView.svelte';
	import { Button } from '$lib/primitives/ui/button/index.js';
	import { Input } from '$lib/primitives/ui/input/index.js';
	import { Table, List, LayoutGrid, Columns, ChevronLeft, ChevronRight, Search, CircleHelp } from '@lucide/svelte';

	let {
		data,
		columns,
		view = $bindable('table'),
		loading = false,
		error = null,
		pagination,
		selection = $bindable([]),
		kanbanColumnKey,
		onViewChange,
		onPageChange,
		onSortChange,
		onSelectionChange,
		onSearch,
		onKanbanMove,
		onItemClick
	}: DataViewProps<any> & { error?: any } = $props();

	// Internal state for things not bound directly or needing extra processing
	let searchQuery = $state('');
	let currentPage = $state(1);

	$effect(() => {
		if (pagination) {
			currentPage = pagination.page;
		}
	});

	function handleViewChange(newView: typeof view) {
		view = newView;
		onViewChange?.(newView);
	}

	function handleSelectionChange(newSelection: string[]) {
		selection = newSelection;
		onSelectionChange?.(newSelection);
	}

	function handleSearchChange(e: Event) {
		const target = e.target as HTMLInputElement;
		searchQuery = target.value;
		// Debounce search
		clearTimeout(searchTimeout);
		searchTimeout = setTimeout(() => {
			onSearch?.(searchQuery);
		}, 300);
	}

	let searchTimeout: any;

	function handlePageChange(newPage: number) {
		if (pagination && newPage >= 1 && newPage <= pagination.totalPages) {
			currentPage = newPage;
			onPageChange?.(newPage);
		}
	}
</script>

<div data-testid="data-view-container" class="data-view-container space-y-4">
	<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
		<div class="relative flex-1 max-w-sm">
			<Search class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
			<Input
				type="search"
				placeholder="Search records..."
				class="pl-9 h-10 ring-offset-background"
				value={searchQuery}
				oninput={handleSearchChange}
				aria-label="Search records"
			/>
		</div>
		<div class="flex items-center gap-2">
			<nav class="flex items-center gap-1 border rounded-lg p-1 bg-muted/20" aria-label="View switch">
				<Button
					data-testid="view-switch-table"
					variant={view === 'table' ? 'secondary' : 'ghost'}
					size="icon"
					class="h-8 w-8 transition-all"
					onclick={() => handleViewChange('table')}
					title="Table View"
					aria-pressed={view === 'table'}
				>
					<Table class="h-4 w-4" />
				</Button>
				<Button
					data-testid="view-switch-list"
					variant={view === 'list' ? 'secondary' : 'ghost'}
					size="icon"
					class="h-8 w-8 transition-all"
					onclick={() => handleViewChange('list')}
					title="List View"
					aria-pressed={view === 'list'}
				>
					<List class="h-4 w-4" />
				</Button>
				<Button
					data-testid="view-switch-card"
					variant={view === 'card' ? 'secondary' : 'ghost'}
					size="icon"
					class="h-8 w-8 transition-all"
					onclick={() => handleViewChange('card')}
					title="Card View"
					aria-pressed={view === 'card'}
				>
					<LayoutGrid class="h-4 w-4" />
				</Button>
				<Button
					data-testid="view-switch-kanban"
					variant={view === 'kanban' ? 'secondary' : 'ghost'}
					size="icon"
					class="h-8 w-8 transition-all"
					onclick={() => handleViewChange('kanban')}
					title="Kanban View"
					aria-pressed={view === 'kanban'}
				>
					<Columns class="h-4 w-4" />
				</Button>
			</nav>
		</div>
	</div>

	{#if loading}
		<div class="flex h-64 flex-col items-center justify-center gap-2 border rounded-xl border-dashed">
			<div class="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
			<p class="text-sm text-muted-foreground animate-pulse">Loading data...</p>
		</div>
	{:else if error}
		<div class="flex h-64 flex-col items-center justify-center gap-2 border border-destructive/20 rounded-xl bg-destructive/5 text-destructive">
			<CircleHelp class="h-8 w-8" />
			<p class="font-semibold">Error loading data</p>
			<p class="text-sm opacity-80">{error.message || error}</p>
		</div>
	{:else}
		<div class="view-content min-h-[400px]">
			{#if view === 'table'}
				<div class="rounded-xl border bg-card shadow-sm overflow-hidden">
					<TableView
						{data}
						{columns}
						bind:selection
						onSelectionChange={handleSelectionChange}
						onSortChange={(id, dir) => onSortChange?.(id, dir)}
						{onItemClick}
					/>
				</div>
			{:else if view === 'list'}
				<ListView {data} {columns} bind:selection onSelectionChange={handleSelectionChange} {onItemClick} />
			{:else if view === 'card'}
				<CardView {data} {columns} bind:selection onSelectionChange={handleSelectionChange} {onItemClick} />
			{:else if view === 'kanban'}
				<KanbanView
					{data}
					{columns}
					kanbanColumnKey={(kanbanColumnKey as string) || ''}
					{onKanbanMove}
				/>
			{/if}
		</div>

		{#if pagination && pagination.totalPages > 1}
			<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between py-4 border-t">
				<div class="text-sm text-muted-foreground">
					Showing <span class="font-medium">{(pagination.page - 1) * pagination.pageSize + 1}</span> to <span class="font-medium">{Math.min(
						pagination.page * pagination.pageSize,
						pagination.total
					)}</span> of <span class="font-medium">{pagination.total}</span> results
				</div>
				<div class="flex items-center gap-2">
					<Button
						variant="outline"
						size="sm"
						class="h-8 px-3"
						disabled={pagination.page <= 1}
						onclick={() => handlePageChange(pagination.page - 1)}
					>
						<ChevronLeft class="h-4 w-4 mr-1" />
						Previous
					</Button>
					<div class="flex items-center gap-1">
						{#each Array(Math.min(5, pagination.totalPages)) as _, i}
							{@const pageNum = i + 1}
							<Button
								variant={pagination.page === pageNum ? 'secondary' : 'ghost'}
								size="icon"
								class="h-8 w-8"
								onclick={() => handlePageChange(pageNum)}
							>
								{pageNum}
							</Button>
						{/each}
						{#if pagination.totalPages > 5}
							<span class="px-2">...</span>
							<Button
								variant={pagination.page === pagination.totalPages ? 'secondary' : 'ghost'}
								size="icon"
								class="h-8 w-8"
								onclick={() => handlePageChange(pagination.totalPages)}
							>
								{pagination.totalPages}
							</Button>
						{/if}
					</div>
					<Button
						variant="outline"
						size="sm"
						class="h-8 px-3"
						disabled={pagination.page >= pagination.totalPages}
						onclick={() => handlePageChange(pagination.page + 1)}
					>
						Next
						<ChevronRight class="h-4 w-4 ml-1" />
					</Button>
				</div>
			</div>
		{/if}
	{/if}
</div>

<style>
	.data-view-container {
		width: 100%;
	}
</style>
