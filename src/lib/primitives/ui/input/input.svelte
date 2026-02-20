<script lang="ts">
	import type { HTMLInputAttributes } from "svelte/elements";
	import { cn } from "$lib/primitives/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		value = $bindable(),
		...restProps
	}: HTMLInputAttributes & { ref?: HTMLInputElement | null } = $props();
</script>

<input
	bind:this={ref}
	bind:value
	class={cn(
		"flex h-11 w-full rounded-md border border-glass-border-light bg-glass-surface-xs px-4 py-2.5 text-sm text-surface-950-50 shadow-glass-sm transition-all duration-200 ease-in-out file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-surface-500 hover:border-glass-border-strong focus-visible:border-primary-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-glass-surface-sm disabled:text-surface-600-400 disabled:opacity-50",
		className
	)}
	{...restProps}
/>
