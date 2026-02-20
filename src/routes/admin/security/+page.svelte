<script lang="ts">
	import { useQuery, useConvexClient } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { useAuth } from '@mmailaender/convex-better-auth-svelte/svelte';
	import { toast } from 'svelte-sonner';

	const client = useConvexClient();
	const auth = useAuth();

	// Queries
	const statsQuery = useQuery(api.csp.getViolationStats, {});
	const violationsQuery = useQuery(api.csp.getViolations, {
		paginationOpts: { numItems: 50, cursor: undefined },
		status: 'new'
	});

	const stats = $derived(statsQuery.data);
	const violations = $derived(violationsQuery.data);

	// Actions
	async function markAsReviewed(violationId: string) {
		try {
			await client.mutation(api.csp.markAsReviewed, { violationId });
			toast.success('Violation marked as reviewed');
		} catch (error) {
			toast.error('Failed to update violation');
		}
	}

	async function markAsResolved(violationId: string) {
		try {
			await client.mutation(api.csp.markAsResolved, { violationId });
			toast.success('Violation marked as resolved');
		} catch (error) {
			toast.error('Failed to update violation');
		}
	}

	async function markAsIgnored(violationId: string) {
		try {
			await client.mutation(api.csp.markAsIgnored, { violationId });
			toast.success('Violation marked as ignored');
		} catch (error) {
			toast.error('Failed to update violation');
		}
	}

	async function clearOldViolations() {
		if (!confirm('Clear all resolved/ignored violations older than 30 days?')) return;
		
		try {
			const count = await client.mutation(api.csp.clearOldViolations, {});
			toast.success(`Cleared ${count} old violations`);
		} catch (error) {
			toast.error('Failed to clear old violations');
		}
	}
</script>

<div class="w-full flex-1 animate-fade-in-out overflow-y-auto">
	<div class="mx-auto flex max-w-[1400px] flex-col gap-8 px-8 py-10">
		<!-- Page Heading -->
		<div class="flex items-center justify-between">
			<div class="flex flex-col gap-2">
				<h2 class="text-4xl font-black text-slate-900 dark:text-white">
					CSP Violation Monitoring
				</h2>
				<p class="text-lg text-slate-500 dark:text-slate-400">
					Monitor and manage Content Security Policy violations
				</p>
			</div>
			<button
				class="btn btn-sm preset-tonal-destructive"
				onclick={clearOldViolations}
			>
				<span class="material-symbols-outlined text-sm">cleaning_services</span>
				<span>Clear Old Violations</span>
			</button>
		</div>

		<!-- Statistics Cards -->
		{#if stats}
			<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
				<div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
					<div class="text-sm font-medium text-slate-500 dark:text-slate-400">Total Violations</div>
					<div class="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{stats.total}</div>
				</div>
				<div class="rounded-xl border border-amber-200 bg-amber-50 p-6 shadow-sm dark:border-amber-900 dark:bg-amber-950">
					<div class="text-sm font-medium text-amber-600 dark:text-amber-400">New</div>
					<div class="mt-2 text-3xl font-bold text-amber-700 dark:text-amber-300">{stats.new}</div>
				</div>
				<div class="rounded-xl border border-blue-200 bg-blue-50 p-6 shadow-sm dark:border-blue-900 dark:bg-blue-950">
					<div class="text-sm font-medium text-blue-600 dark:text-blue-400">Reviewed</div>
					<div class="mt-2 text-3xl font-bold text-blue-700 dark:text-blue-300">{stats.reviewed}</div>
				</div>
				<div class="rounded-xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm dark:border-emerald-900 dark:bg-emerald-950">
					<div class="text-sm font-medium text-emerald-600 dark:text-emerald-400">Resolved</div>
					<div class="mt-2 text-3xl font-bold text-emerald-700 dark:text-emerald-300">{stats.resolved}</div>
				</div>
				<div class="rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
					<div class="text-sm font-medium text-slate-600 dark:text-slate-400">Ignored</div>
					<div class="mt-2 text-3xl font-bold text-slate-700 dark:text-slate-300">{stats.ignored}</div>
				</div>
			</div>

			<!-- Top Violations -->
			<div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
				<!-- Top Blocked URIs -->
				<div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
					<h3 class="mb-4 text-lg font-bold text-slate-900 dark:text-white">Top Blocked URIs</h3>
					{#if stats.topBlockedUris.length > 0}
						<div class="space-y-3">
							{#each stats.topBlockedUris as { uri, count }}
								<div class="flex items-center justify-between">
									<code class="text-xs text-slate-600 dark:text-slate-400 truncate max-w-md">
										{uri}
									</code>
									<span class="badge badge-sm preset-filled-surface">{count}</span>
								</div>
							{/each}
						</div>
					{:else}
						<p class="text-sm text-slate-500 dark:text-slate-400">No violations recorded yet</p>
					{/if}
				</div>

				<!-- Top Directives -->
				<div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
					<h3 class="mb-4 text-lg font-bold text-slate-900 dark:text-white">Top Violated Directives</h3>
					{#if stats.topDirectives.length > 0}
						<div class="space-y-3">
							{#each stats.topDirectives as { directive, count }}
								<div class="flex items-center justify-between">
									<code class="text-xs text-slate-600 dark:text-slate-400">
										{directive}
									</code>
									<span class="badge badge-sm preset-filled-surface">{count}</span>
								</div>
							{/each}
						</div>
					{:else}
						<p class="text-sm text-slate-500 dark:text-slate-400">No violations recorded yet</p>
					{/if}
				</div>
			</div>
		{/if}

		<!-- Recent Violations Table -->
		<div class="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
			<div class="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
				<h3 class="text-lg font-bold text-slate-900 dark:text-white">
					Recent Violations (New)
				</h3>
			</div>
			<div class="overflow-x-auto">
				<table class="w-full text-left text-sm">
					<thead class="bg-slate-50 dark:bg-slate-900">
						<tr>
							<th class="px-6 py-3 font-medium text-slate-500 dark:text-slate-400">Blocked URI</th>
							<th class="px-6 py-3 font-medium text-slate-500 dark:text-slate-400">Directive</th>
							<th class="px-6 py-3 font-medium text-slate-500 dark:text-slate-400">Source</th>
							<th class="px-6 py-3 font-medium text-slate-500 dark:text-slate-400">Time</th>
							<th class="px-6 py-3 font-medium text-slate-500 dark:text-slate-400">Actions</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
						{#if violations?.page && violations.page.length > 0}
							{#each violations.page as violation}
								<tr class="hover:bg-slate-50 dark:hover:bg-slate-900">
									<td class="px-6 py-4">
										<code class="text-xs text-slate-600 dark:text-slate-400 max-w-xs block truncate">
											{violation.blockedUri}
										</code>
									</td>
									<td class="px-6 py-4">
										<code class="text-xs text-slate-600 dark:text-slate-400">
											{violation.effectiveDirective}
										</code>
									</td>
									<td class="px-6 py-4 text-slate-600 dark:text-slate-400">
										{violation.sourceFile || 'N/A'}
									</td>
									<td class="px-6 py-4 text-slate-600 dark:text-slate-400">
										{new Date(violation.timestamp).toLocaleString()}
									</td>
									<td class="px-6 py-4">
										<div class="flex gap-2">
											<button
												class="btn-icon preset-tonal"
												title="Mark as reviewed"
												onclick={() => markAsReviewed(violation._id)}
											>
												<span class="material-symbols-outlined text-sm">visibility</span>
											</button>
											<button
												class="btn-icon preset-tonal-success"
												title="Mark as resolved"
												onclick={() => markAsResolved(violation._id)}
											>
												<span class="material-symbols-outlined text-sm">check_circle</span>
											</button>
											<button
												class="btn-icon preset-tonal-surface"
												title="Mark as ignored"
												onclick={() => markAsIgnored(violation._id)}
											>
												<span class="material-symbols-outlined text-sm">hide_source</span>
											</button>
										</div>
									</td>
								</tr>
							{/each}
						{:else}
							<tr>
								<td colspan="5" class="px-6 py-8 text-center text-slate-500 dark:text-slate-400">
									No new violations
								</td>
							</tr>
						{/if}
					</tbody>
				</table>
			</div>
		</div>
	</div>
</div>
