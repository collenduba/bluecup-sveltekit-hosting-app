<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from '$lib/primitives/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		variant = 'default',
		size = 'default',
		children,
		...restProps
	}: HTMLButtonAttributes & {
		ref?: HTMLButtonElement | null;
		variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
		size?: 'default' | 'sm' | 'lg' | 'icon';
	} = $props();

	const variants = {
		default: 'bg-primary text-primary-foreground shadow-glass-sm hover:bg-primary/90 focus-visible:ring-primary',
		destructive: 'bg-destructive text-destructive-foreground shadow-glass-sm hover:bg-destructive/90 focus-visible:ring-destructive',
		outline: 'border border-glass-border-light bg-glass-surface-sm text-surface-950-50 shadow-glass-sm hover:bg-glass-surface-md hover:text-surface-950-50 focus-visible:ring-primary',
		secondary: 'bg-secondary text-secondary-foreground shadow-glass-sm hover:bg-secondary/80 focus-visible:ring-secondary',
		ghost: 'hover:bg-glass-surface-sm hover:text-surface-950-50 focus-visible:ring-primary',
		link: 'text-primary underline-offset-4 hover:underline focus-visible:ring-primary',
	};

	const sizes = {
		default: 'h-10 px-5 py-2.5 text-sm', // Increased from h-9 to h-10 for better touch target
		sm: 'h-9 rounded-md px-3.5 text-xs', // Increased from h-8
		lg: 'h-12 rounded-md px-8 text-base', // Increased from h-10
		icon: 'h-11 w-11', // Increased from h-9 for 44px touch target
	};
</script>

<button
	bind:this={ref}
	class={cn(
		"inline-flex items-center justify-center rounded-md font-medium transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed",
		variants[variant],
		sizes[size],
		className
	)}
	{...restProps}
>
	{@render children?.()}
</button>
