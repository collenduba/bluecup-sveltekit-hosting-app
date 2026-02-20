<script lang="ts">
	import { clsx } from 'clsx';
	import { twMerge } from 'tailwind-merge';

	interface Props {
		log: {
			_id: string;
			timestamp: number;
			level: 'info' | 'warn' | 'error';
			service: string;
			action?: string;
			message: string;
		};
		class?: string;
		onclick?: () => void;
	}

	let { log, class: className, onclick }: Props = $props();

	const levelStyles = {
		info: 'text-blue-600 bg-blue-50 border-blue-100',
		warn: 'text-yellow-600 bg-yellow-50 border-yellow-100',
		error: 'text-red-600 bg-red-50 border-red-100'
	};

	const formattedTime = $derived(new Date(log.timestamp).toLocaleTimeString());
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class={twMerge(
		'flex items-center gap-4 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors',
		className
	)}
	{onclick}
>
	<div class="flex-shrink-0 w-16 text-xs text-gray-400 font-mono">
		{formattedTime}
	</div>

	<div
		class={clsx(
			'flex-shrink-0 px-2 py-0.5 rounded text-[10px] font-bold uppercase border',
			levelStyles[log.level]
		)}
	>
		{log.level}
	</div>

	<div class="flex-shrink-0 w-24 text-xs font-semibold text-gray-600 truncate">
		{log.service}
	</div>

	<div class="flex-grow text-sm text-gray-800 truncate">
		{log.message}
	</div>

	{#if log.action}
		<div class="flex-shrink-0 text-[10px] font-mono text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
			{log.action}
		</div>
	{/if}
</div>
