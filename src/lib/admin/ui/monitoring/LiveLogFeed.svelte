<script lang="ts">
	import { useQuery } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import MonitoringDashboard from './MonitoringDashboard.svelte';
	import PerformanceCharts from './PerformanceCharts.svelte';

	let level = $state<'info' | 'warn' | 'error' | 'all'>('all');
	let service = $state<string | undefined>(undefined);
	let search = $state('');
	let debouncedSearch = $state('');

	let timeout: ReturnType<typeof setTimeout>;
	$effect(() => {
		clearTimeout(timeout);
		timeout = setTimeout(() => {
			debouncedSearch = search;
		}, 300);
	});

	const logsQuery = useQuery(api.admin.getLogs, () => ({
		level: level === 'all' ? undefined : level,
		service,
		search: debouncedSearch || undefined,
		paginationOpts: {
			numItems: 50,
			cursor: null
		}
	}));

	const metricsQuery = useQuery(api.admin.getPerformanceMetrics, {});

	let logs = $derived(logsQuery.data?.page ?? []);
	let isLoadingLogs = $derived(logsQuery.isLoading);
	let metrics = $derived(metricsQuery.data);
	let isLoadingMetrics = $derived(metricsQuery.isLoading);

	function handleChartPointClick(time: string) {
		// Correlation: Search for logs around this time
		// For now, we just set the search term to the time string
		search = time;
	}
</script>

<div class="flex flex-col h-full">
	<PerformanceCharts {metrics} isLoading={isLoadingMetrics} onPointClick={handleChartPointClick} />

	<!-- Filter Bar -->
	<div class="flex flex-col sm:flex-row items-center gap-4 px-6 py-4 bg-white border-b border-gray-200">
		<div class="flex-grow w-full sm:w-auto relative">
			<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
				<svg
					class="h-4 w-4 text-gray-400"
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
					/>
				</svg>
			</div>
			<input
				type="text"
				bind:value={search}
				placeholder="Search logs..."
				class="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
			/>
		</div>

		<div class="flex items-center gap-4 w-full sm:w-auto">
			<div class="flex items-center gap-2">
				<label for="level-select" class="text-xs font-bold text-gray-400 uppercase">Level</label>
				<select
					id="level-select"
					bind:value={level}
					class="text-xs border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
				>
					<option value="all">All Levels</option>
					<option value="info">Info</option>
					<option value="warn">Warning</option>
					<option value="error">Error</option>
				</select>
			</div>

			<div class="flex items-center gap-2">
				<label for="service-select" class="text-xs font-bold text-gray-400 uppercase">Service</label>
				<select
					id="service-select"
					bind:value={service}
					class="text-xs border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
				>
					<option value={undefined}>All Services</option>
					<option value="auth">Auth</option>
					<option value="billing">Billing</option>
					<option value="db">Database</option>
					<option value="udf">UDFs</option>
				</select>
			</div>
		</div>
	</div>

	<div class="flex-grow overflow-hidden">
		<MonitoringDashboard {logs} isLoading={isLoadingLogs} />
	</div>
</div>
