<script lang="ts">
	import { formatLatencyData, formatErrorRateData } from '$lib/admin/utils/monitoring';

	interface Props {
		metrics: any;
		isLoading?: boolean;
		onPointClick?: (time: string) => void;
	}

	let { metrics, isLoading = false, onPointClick }: Props = $props();

	let latencyPaths = $derived(
		metrics?.latency ? formatLatencyData(metrics.latency, 400, 100) : { avgPath: '', p95Path: '' }
	);
	let errorPath = $derived(
		metrics?.errorRates ? formatErrorRateData(metrics.errorRates, 400, 100) : { path: '' }
	);

	function handlePointClick(time: string) {
		if (onPointClick) onPointClick(time);
	}
</script>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-white border-b border-gray-200">
	<!-- Latency Chart -->
	<div class="md:col-span-1 flex flex-col gap-2">
		<div class="flex items-center justify-between">
			<h3 class="text-xs font-bold uppercase tracking-wider text-gray-400">UDF Latency</h3>
			<div class="flex gap-2">
				<div class="flex items-center gap-1">
					<div class="w-2 h-0.5 bg-primary-500"></div>
					<span class="text-[10px] text-gray-500">AVG</span>
				</div>
				<div class="flex items-center gap-1">
					<div class="w-2 h-0.5 bg-gray-300"></div>
					<span class="text-[10px] text-gray-500">P95</span>
				</div>
			</div>
		</div>
		<div class="h-24 w-full relative group">
			{#if isLoading}
				<div class="absolute inset-0 flex items-center justify-center bg-white/50 z-10">
					<div class="animate-pulse h-full w-full bg-gray-100 rounded"></div>
				</div>
			{/if}
			<svg class="w-full h-full overflow-visible" viewBox="0 0 400 100" preserveAspectRatio="none">
				<path
					d={latencyPaths.p95Path}
					fill="none"
					stroke="#e5e7eb"
					stroke-width="1"
					vector-effect="non-scaling-stroke"
				/>
				<path
					d={latencyPaths.avgPath}
					fill="none"
					stroke="var(--color-primary-500, #11d483)"
					stroke-width="2"
					vector-effect="non-scaling-stroke"
				/>

				<!-- Interactive Points -->
				{#if metrics?.latency}
					{#each metrics.latency as point, i}
						{@const stepX = 400 / (metrics.latency.length - 1)}
						{@const maxVal = Math.max(...metrics.latency.map((d: any) => d.p95), 100)}
						<!-- svelte-ignore a11y_click_events_have_key_events -->
						<!-- svelte-ignore a11y_no_static_element_interactions -->
						<circle
							cx={i * stepX}
							cy={100 - (point.avg / maxVal) * 100}
							r="3"
							class="fill-primary-500 opacity-0 group-hover:opacity-100 cursor-pointer hover:r-4 transition-all"
							onclick={() => handlePointClick(point.time)}
						>
							<title>{point.time}: {point.avg}ms</title>
						</circle>
					{/each}
				{/if}
			</svg>
		</div>
	</div>

	<!-- Error Rate Chart -->
	<div class="md:col-span-1 flex flex-col gap-2">
		<h3 class="text-xs font-bold uppercase tracking-wider text-gray-400">Error Rate</h3>
		<div class="h-24 w-full relative">
			{#if isLoading}
				<div class="absolute inset-0 flex items-center justify-center bg-white/50 z-10">
					<div class="animate-pulse h-full w-full bg-gray-100 rounded"></div>
				</div>
			{/if}
			<svg class="w-full h-full overflow-visible" viewBox="0 0 400 100" preserveAspectRatio="none">
				<path
					d={errorPath.path}
					fill="none"
					stroke="#ef4444"
					stroke-width="2"
					vector-effect="non-scaling-stroke"
				/>
			</svg>
		</div>
	</div>

	<!-- Usage Stats -->
	<div class="md:col-span-1 grid grid-cols-3 gap-4">
		<div class="flex flex-col">
			<span class="text-[10px] font-bold uppercase tracking-wider text-gray-400">UDF Calls</span>
			<span class="text-lg font-bold text-gray-900"
				>{metrics?.usage?.totalUdfCalls?.toLocaleString() ?? 0}</span
			>
		</div>
		<div class="flex flex-col">
			<span class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Storage</span>
			<span class="text-lg font-bold text-gray-900">{metrics?.usage?.storageUsed ?? 0} GB</span>
		</div>
		<div class="flex flex-col">
			<span class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Active</span>
			<span class="text-lg font-bold text-gray-900"
				>{metrics?.usage?.activeUsers?.toLocaleString() ?? 0}</span
			>
		</div>
	</div>
</div>
