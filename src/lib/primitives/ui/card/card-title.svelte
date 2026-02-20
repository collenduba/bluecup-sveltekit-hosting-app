<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import { cn } from "$lib/primitives/utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: HTMLAttributes<HTMLHeadingElement> & { ref?: HTMLHeadingElement | null } = $props();
</script>

<h3
	bind:this={ref}
	class={cn("font-semibold leading-none tracking-tight", className)}
	{...restProps}
>
	{@render children?.()}
</h3>
