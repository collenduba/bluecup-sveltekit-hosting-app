<script lang="ts">
	import type { HTMLThAttributes } from "svelte/elements";
	import { cn } from "$lib/primitives/utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: HTMLThAttributes & { ref?: HTMLTableCellElement | null } = $props();
</script>

<th
	bind:this={ref}
	class={cn(
		"h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</th>
