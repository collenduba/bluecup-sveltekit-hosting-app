<script lang="ts">
	import type { Column } from './types.js';
	import * as Card from '$lib/primitives/ui/card/index.js';
	import { cn } from '$lib/primitives/utils.js';

	let {
		data,
		columns,
		selection = $bindable([]),
		onSelectionChange,
		onItemClick
	}: {
		data: any[];
		columns: Column<any>[];
		selection?: string[];
		onSelectionChange?: (ids: string[]) => void;
		onItemClick?: (item: any) => void;
	} = $props();

	function toggleSelection(e: Event, id: string) {
		e.stopPropagation();
		if (selection.includes(id)) {
			selection = selection.filter((i) => i !== id);
		} else {
			selection = [...selection, id];
		}
		onSelectionChange?.(selection);
	}
</script>

<div data-testid="card-view" class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
	{#each data as item, index (item.id || item._id || index)}
		<Card.Root
			class={cn(
				"relative transition-all hover:shadow-md",
				selection.includes(item.id || item._id) && "ring-2 ring-primary border-primary",
				onItemClick && "cursor-pointer"
			)}
			onclick={() => onItemClick?.(item)}
		>
			<div class="absolute right-4 top-4 z-10">
				<input
					type="checkbox"
					class="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
					checked={selection.includes(item.id || item._id)}
					onchange={(e) => toggleSelection(e, item.id || item._id)}
					onclick={(e) => e.stopPropagation()}
				/>
			</div>
			<Card.Header class="pb-2">
				{#if columns[0]}
					<Card.Title class="text-base">
						{#if columns[0].cell}
							{@render columns[0].cell(item)}
						{:else if columns[0].accessorKey}
							{item[columns[0].accessorKey]}
						{/if}
					</Card.Title>
				{/if}
			</Card.Header>
			<Card.Content>
				<dl class="space-y-2">
					{#each columns.slice(1) as column}
						<div class="flex flex-col">
							<dt class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">{column.header}</dt>
							<dd class="text-sm">
								{#if column.cell}
									{@render column.cell(item)}
								{:else if column.accessorKey}
									{item[column.accessorKey]}
								{/if}
							</dd>
						</div>
					{/each}
				</dl>
			</Card.Content>
		</Card.Root>
	{/each}
</div>
