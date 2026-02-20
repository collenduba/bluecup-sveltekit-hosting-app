<script lang="ts">
	import LogEntry from './LogEntry.svelte';
	import LogDetailPanel from './LogDetailPanel.svelte';

	interface Props {
		logs: any[];
		isLoading?: boolean;
	}

	let { logs = [], isLoading = false }: Props = $props();

	let selectedLog = $state<any | null>(null);
	let listContainer = $state<HTMLElement | undefined>();
	let shouldAutoScroll = $state(true);

	function handleLogClick(log: any) {
		selectedLog = log;
	}

	function closeDetails() {
		selectedLog = null;
	}

	function handleScroll(e: Event) {
		const target = e.target as HTMLElement;
		const atBottom = target.scrollHeight - target.scrollTop <= target.clientHeight + 10;
		shouldAutoScroll = atBottom;
	}

	$effect(() => {
		if (shouldAutoScroll && listContainer && logs.length > 0) {
			listContainer.scrollTo({
				top: listContainer.scrollHeight,
				behavior: 'smooth'
			});
		}
	});
</script>

<div class="flex flex-col h-full bg-gray-50 overflow-hidden">
	<div class="flex-shrink-0 px-6 py-4 bg-white border-b border-gray-200">
		<h1 class="text-xl font-bold text-gray-900">System Monitoring</h1>
		<p class="text-sm text-gray-500">Real-time system logs and performance observability.</p>
	</div>

	<div class="flex-grow flex overflow-hidden">
		<!-- Master List -->
		<div class="flex-grow flex flex-col overflow-hidden bg-white">
			{#if isLoading && logs.length === 0}
				<div class="flex-grow flex items-center justify-center">
					<div
						class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"
						aria-label="Loading"
					></div>
				</div>
			{:else if logs.length === 0}
				<div class="flex-grow flex flex-col items-center justify-center text-center p-12">
					<p class="text-gray-500">No logs found.</p>
				</div>
			{:else}
				<div
					bind:this={listContainer}
					onscroll={handleScroll}
					class="flex-grow overflow-y-auto"
				>
					{#each logs as log (log._id)}
						<LogEntry
							{log}
							class={selectedLog?._id === log._id ? 'bg-primary-50 border-l-4 border-l-primary-600' : ''}
							onclick={() => handleLogClick(log)}
						/>
					{/each}
				</div>
			{/if}
		</div>

		<!-- Detail Panel (Fixed Width/Responsive) -->
		<div
			class="flex-shrink-0 transition-all duration-300 ease-in-out"
			style="width: {selectedLog ? '400px' : '0'}"
		>
			{#if selectedLog}
				<LogDetailPanel log={selectedLog} onClose={closeDetails} class="w-[400px]" />
			{/if}
		</div>
	</div>
</div>
