<script lang="ts">
	import type { Column } from './types.js';
	import * as Card from '$lib/primitives/ui/card/index.js';
	import { cn } from '$lib/primitives/utils.js';

	let {
		data,
		columns,
		kanbanColumnKey,
		onKanbanMove
	}: {
		data: any[];
		columns: Column<any>[];
		kanbanColumnKey: string;
		onKanbanMove?: (id: string, newStatus: any) => void;
	} = $props();

	// Local state for optimistic updates
	let localData = $state<any[]>([]);

	// Sync local data when prop changes
	$effect(() => {
		localData = data;
	});

	// Group local data by the specified key
	const groupedData = $derived.by(() => {
		const groups: Record<string, any[]> = {};
		localData.forEach((item) => {
			const val = String(item[kanbanColumnKey]);
			if (!groups[val]) groups[val] = [];
			groups[val].push(item);
		});
		return groups;
	});

	let draggingId = $state<string | null>(null);

	function handleDragStart(e: DragEvent, id: string) {
		draggingId = id;
		if (e.dataTransfer) {
			e.dataTransfer.setData('text/plain', id);
			e.dataTransfer.effectAllowed = 'move';
		}
	}

	function handleDragOver(e: DragEvent) {
		e.preventDefault();
		if (e.dataTransfer) {
			e.dataTransfer.dropEffect = 'move';
		}
	}

	function handleDrop(e: DragEvent, newStatus: string) {
		e.preventDefault();
		const id = e.dataTransfer?.getData('text/plain') || draggingId;
		if (id) {
			// Optimistic update
			localData = localData.map((item) => {
				if ((item.id || item._id) === id) {
					return { ...item, [kanbanColumnKey]: newStatus };
				}
				return item;
			});
			onKanbanMove?.(id, newStatus);
		}
		draggingId = null;
	}
</script>

<div data-testid="kanban-view" class="flex gap-4 overflow-x-auto pb-4 h-full">
	{#each Object.entries(groupedData) as [status, items]}
		<div
			role="list"
			class="flex flex-col w-80 shrink-0 gap-4 bg-muted/30 p-4 rounded-lg border"
			ondragover={handleDragOver}
			ondrop={(e) => handleDrop(e, status)}
		>
			<div class="flex items-center justify-between mb-2">
				<h3 class="font-semibold text-sm capitalize">{status}</h3>
				<span class="text-xs bg-muted px-2 py-0.5 rounded-full">{items.length}</span>
			</div>

			<div class="flex flex-col gap-3 min-h-[100px]">
				{#each items as item, index (item.id || item._id || index)}
					<Card.Root
						draggable="true"
						ondragstart={(e) => handleDragStart(e, item.id || item._id)}
						class={cn(
							"cursor-grab active:cursor-grabbing hover:ring-2 hover:ring-primary/20",
							draggingId === (item.id || item._id) && "opacity-50"
						)}
					>
						<Card.Header class="p-4">
							<Card.Title class="text-sm">
								{#if columns[0]}
									{#if columns[0].cell}
										{@render columns[0].cell(item)}
									{:else if columns[0].accessorKey}
										{item[columns[0].accessorKey]}
									{/if}
								{/if}
							</Card.Title>
						</Card.Header>
						<Card.Content class="p-4 pt-0 text-xs text-muted-foreground">
							{#each columns.slice(1, 3) as column}
								<div class="mt-1">
									<span class="font-medium">{column.header}:</span>
									<span>
										{#if column.cell}
											{@render column.cell(item)}
										{:else if column.accessorKey}
											{item[column.accessorKey]}
										{/if}
									</span>
								</div>
							{/each}
						</Card.Content>
					</Card.Root>
				{/each}
			</div>
		</div>
	{/each}
</div>
