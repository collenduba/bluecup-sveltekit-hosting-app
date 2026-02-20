<script lang="ts">
	import type { Column } from './types.js';
	import * as Table from '$lib/primitives/ui/table/index.js';
	import { ArrowUp, ArrowDown, ArrowUpDown } from '@lucide/svelte';
	import { Button } from '$lib/primitives/ui/button/index.js';

	let {
		data,
		columns,
		selection = $bindable([]),
		onSelectionChange,
		onSortChange,
		onItemClick
	}: {
		data: any[];
		columns: Column<any>[];
		selection?: string[];
		onSelectionChange?: (ids: string[]) => void;
		onSortChange?: (id: string, direction: 'asc' | 'desc' | null) => void;
		onItemClick?: (item: any) => void;
	} = $props();

	let sortConfig = $state<{ id: string; direction: 'asc' | 'desc' | null }>({
		id: '',
		direction: null
	});

	function handleSort(id: string) {
		let nextDirection: 'asc' | 'desc' | null = 'asc';
		if (sortConfig.id === id) {
			if (sortConfig.direction === 'asc') nextDirection = 'desc';
			else if (sortConfig.direction === 'desc') nextDirection = null;
		}
		sortConfig = { id, direction: nextDirection };
		onSortChange?.(id, nextDirection);
	}

	function toggleSelection(e: Event, id: string) {
		e.stopPropagation();
		if (selection.includes(id)) {
			selection = selection.filter((i) => i !== id);
		} else {
			selection = [...selection, id];
		}
		onSelectionChange?.(selection);
	}

	function toggleAll(e: Event) {
		e.stopPropagation();
		if (selection.length === data.length) {
			selection = [];
		} else {
			selection = data.map((item) => item.id || item._id);
		}
		onSelectionChange?.(selection);
	}
</script>

<Table.Root data-testid="table-view">
	<Table.Header>
		<Table.Row>
			<Table.Head class="w-[50px]">
				<input
					type="checkbox"
					class="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
					checked={data.length > 0 && selection.length === data.length}
					onchange={toggleAll}
				/>
			</Table.Head>
			{#each columns as column}
				<Table.Head>
					{#if column.sortable}
						<Button
							variant="ghost"
							size="sm"
							class="-ml-3 h-8 data-[state=open]:bg-accent"
							onclick={(e) => { e.stopPropagation(); handleSort(column.id); }}
						>
							<span>{column.header}</span>
							{#if sortConfig.id === column.id}
								{#if sortConfig.direction === 'asc'}
									<ArrowUp class="ml-2 h-4 w-4" />
								{:else if sortConfig.direction === 'desc'}
									<ArrowDown class="ml-2 h-4 w-4" />
								{/if}
							{:else}
								<ArrowUpDown class="ml-2 h-4 w-4" />
							{/if}
						</Button>
					{:else}
						{column.header}
					{/if}
				</Table.Head>
			{/each}
		</Table.Row>
	</Table.Header>
	<Table.Body>
		{#each data as item, index (item.id || item._id || index)}
			<Table.Row 
				data-state={selection.includes(item.id || item._id) ? 'selected' : undefined}
				class={onItemClick ? "cursor-pointer" : ""}
				onclick={() => onItemClick?.(item)}
			>
				<Table.Cell>
					<input
						type="checkbox"
						checked={selection.includes(item.id || item._id)}
						onchange={(e) => toggleSelection(e, item.id || item._id)}
						onclick={(e) => e.stopPropagation()}
					/>
				</Table.Cell>
				{#each columns as column}
					<Table.Cell>
						{#if column.cell}
							{@render column.cell(item)}
						{:else if column.accessorKey}
							{item[column.accessorKey]}
						{/if}
					</Table.Cell>
				{/each}
			</Table.Row>
		{/each}
	</Table.Body>
</Table.Root>
