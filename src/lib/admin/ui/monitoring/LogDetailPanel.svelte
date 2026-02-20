<script lang="ts">
	import { twMerge } from 'tailwind-merge';
	import { clsx } from 'clsx';

	interface Props {
		log: any | null;
		class?: string;
		onClose?: () => void;
	}

	let { log, class: className, onClose }: Props = $props();

	const levelStyles = {
		info: 'text-blue-600 bg-blue-50',
		warn: 'text-yellow-600 bg-yellow-50',
		error: 'text-red-600 bg-red-50'
	};
</script>

<div class={twMerge('flex flex-col h-full bg-white border-l border-gray-200 shadow-xl', className)}>
	<div class="flex items-center justify-between px-6 py-4 border-b border-gray-100">
		<h2 class="text-lg font-bold text-gray-900">Log Details</h2>
		{#if onClose}
			<button
				type="button"
				class="text-gray-400 hover:text-gray-500 transition-colors"
				onclick={onClose}
				aria-label="Close"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="h-6 w-6"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
			</button>
		{/if}
	</div>

	<div class="flex-grow overflow-y-auto p-6">
		{#if log}
			<div class="space-y-6">
				<!-- Header Info -->
				<div class="flex items-center gap-3">
					<span
						class={clsx(
							'px-2.5 py-1 rounded-full text-xs font-bold uppercase',
							levelStyles[log.level as keyof typeof levelStyles] || 'bg-gray-100 text-gray-600'
						)}
					>
						{log.level}
					</span>
					<span class="text-sm font-mono text-gray-500">
						{new Date(log.timestamp).toLocaleString()}
					</span>
				</div>

				<!-- Message -->
				<div>
					<h3 class="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Message</h3>
					<p class="text-base text-gray-800 leading-relaxed font-medium">
						{log.message}
					</p>
				</div>

				<!-- Core Fields -->
				<div class="grid grid-cols-2 gap-4">
					<div>
						<h3 class="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Service</h3>
						<p class="text-sm text-gray-900 font-mono">{log.service}</p>
					</div>
					<div>
						<h3 class="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Action</h3>
						<p class="text-sm text-gray-900 font-mono">{log.action || 'N/A'}</p>
					</div>
				</div>

				<!-- Metadata -->
				{#if log.metadata && Object.keys(log.metadata).length > 0}
					<div>
						<h3 class="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Metadata</h3>
						<div class="bg-gray-50 rounded-lg p-4 overflow-x-auto">
							<pre class="text-xs text-gray-700 font-mono">{JSON.stringify(log.metadata, null, 2)}</pre>
						</div>
					</div>
				{/if}

				<!-- Identifiers -->
				<div class="space-y-3 pt-4 border-t border-gray-100">
					{#if log.userId}
						<div class="flex justify-between items-center text-xs">
							<span class="text-gray-400 font-bold uppercase">User ID</span>
							<span class="text-gray-600 font-mono">{log.userId}</span>
						</div>
					{/if}
					{#if log.organizationId}
						<div class="flex justify-between items-center text-xs">
							<span class="text-gray-400 font-bold uppercase">Org ID</span>
							<span class="text-gray-600 font-mono">{log.organizationId}</span>
						</div>
					{/if}
					<div class="flex justify-between items-center text-xs">
						<span class="text-gray-400 font-bold uppercase">Log ID</span>
						<span class="text-gray-600 font-mono">{log._id}</span>
					</div>
				</div>
			</div>
		{:else}
			<div class="h-full flex flex-col items-center justify-center text-center py-12">
				<div class="bg-gray-50 rounded-full p-4 mb-4">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="h-10 w-10 text-gray-300"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
						/>
					</svg>
				</div>
				<h3 class="text-sm font-semibold text-gray-900">No log selected</h3>
				<p class="text-xs text-gray-500 mt-1">Select a log entry to view details</p>
			</div>
		{/if}
	</div>
</div>
