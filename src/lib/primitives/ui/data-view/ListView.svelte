<script lang="ts">
	import type { Column } from './types.js';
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

<div data-testid="list-view" class="space-y-3">
	{#each data as item, index (item.id || item._id || index)}
		<div
			role="button"
			tabindex="0"
			class={cn(
				"flex items-center space-x-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:bg-muted/50",
				selection.includes(item.id || item._id) && "ring-2 ring-primary border-primary",
				onItemClick && "cursor-pointer"
			)}
			onclick={() => onItemClick?.(item)}
			onkeydown={(e) => e.key === 'Enter' && onItemClick?.(item)}
		>
			<input
				type="checkbox"
				class="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
				checked={selection.includes(item.id || item._id)}
				onchange={(e) => toggleSelection(e, item.id || item._id)}
				onclick={(e) => e.stopPropagation()}
			/>
			<div class="flex-1 min-w-0">
				<div class="flex items-center justify-between gap-4">
					{#each columns as column}
						<div class="flex flex-col min-w-0">
							<span class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">{column.header}</span>
							<div class="text-sm truncate">
								{#if column.cell}
									{@render column.cell(item)}
								{:else if column.accessorKey}
									{item[column.accessorKey]}
								{/if}
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>
	{/each}
</div>
