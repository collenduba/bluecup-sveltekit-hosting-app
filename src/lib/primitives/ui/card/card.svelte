<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import { cn } from "$lib/primitives/utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: HTMLAttributes<HTMLDivElement> & { ref?: HTMLDivElement | null } = $props();
</script>

<div
	bind:this={ref}
	class={cn(
		"rounded-xl border border-glass-border-light bg-glass-surface-md backdrop-blur-sm text-card-foreground shadow-glass-md transition-all duration-200 ease-in-out hover:shadow-glass-lg",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
