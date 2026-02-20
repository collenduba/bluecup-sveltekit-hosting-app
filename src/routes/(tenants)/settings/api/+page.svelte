<script lang="ts">
    import DataView from '$lib/primitives/ui/data-view/DataView.svelte';
    import { Key, FlaskConical } from '@lucide/svelte';

    const apiKeys = [
        { name: 'Production Key', prefix: 'sk_live_...4x9a', created: 'Oct 24, 2023', lastUsed: '2 mins ago', type: 'prod' },
        { name: 'Staging Test', prefix: 'sk_test_...9b2z', created: 'Sep 12, 2023', lastUsed: 'Yesterday', type: 'test' }
    ];

    const webhookLogs = [
        { status: '200 OK', event: 'invoice.paid', url: 'https://api.yourdomain.com/webhooks', time: 'Just now', type: 'success' },
        { status: '200 OK', event: 'subscription.updated', url: 'https://api.yourdomain.com/webhooks', time: '5 mins ago', type: 'success' },
        { status: '500 Error', event: 'user.created', url: 'https://api.yourdomain.com/webhooks', time: '1 hour ago', type: 'error' }
    ];
</script>

{#snippet apiKeyName(key: any)}
	<div class="flex items-center gap-3">
		<div class="p-2 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
			{#if key.type === 'prod'}
				<Key class="size-4" />
			{:else}
				<FlaskConical class="size-4" />
			{/if}
		</div>
		<span class="font-medium text-slate-900 dark:text-white">{key.name}</span>
	</div>
{/snippet}

{#snippet apiKeyPrefix(key: any)}
	<code class="px-2 py-1 rounded bg-slate-100 dark:bg-black/30 text-slate-600 dark:text-indigo-300 font-mono text-xs border border-slate-200 dark:border-slate-800"
		>{key.prefix}</code
	>
{/snippet}

{#snippet revokeAction(_: any)}
	<button class="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 text-sm font-medium transition-colors"
		>Revoke</button
	>
{/snippet}

{#snippet webhookStatus(log: any)}
	<div class="flex items-center gap-2">
		<span
			class={log.type === 'success'
				? "inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 ring-1 ring-inset ring-emerald-600/20"
				: "inline-flex items-center rounded-full bg-red-100 dark:bg-red-500/10 px-2 py-0.5 text-xs font-medium text-red-700 dark:text-red-400 ring-1 ring-inset ring-red-600/20"}
			>{log.status}</span
		>
		<span class="font-mono text-xs text-slate-600 dark:text-indigo-200 ml-2">{log.event}</span>
	</div>
{/snippet}

<div class="flex flex-col h-full animate-fade-in-out">
    <!-- Content -->
    <div class="max-w-[1200px] mx-auto px-6 py-8 flex flex-col gap-10 pb-20 w-full">
        <!-- SECTION 1: API Keys -->
        <section class="flex flex-col gap-5">
            <div class="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                    <h3 class="text-lg font-bold text-slate-900 dark:text-white">API Keys</h3>
                    <p class="text-sm text-slate-500 dark:text-[#9f9db9]">These keys allow you to authenticate API requests.</p>
                </div>
                <button class="flex items-center justify-center rounded-lg h-9 px-4 bg-primary hover:bg-emerald-600 text-white gap-2 text-sm font-medium transition-all shadow-lg shadow-primary/25">
                    <span class="material-symbols-outlined text-[18px]">add</span>
                    <span>Generate New Key</span>
                </button>
            </div>
            <!-- API Keys Table -->
            <DataView
                data={apiKeys}
                columns={[
                    { id: 'name', header: 'Name', cell: apiKeyName },
                    { id: 'prefix', header: 'Token Prefix', cell: apiKeyPrefix },
                    { id: 'created', header: 'Created', accessorKey: 'created' },
                    { id: 'lastUsed', header: 'Last Used', accessorKey: 'lastUsed' },
                    { id: 'actions', header: '', cell: revokeAction }
                ]}
            />
        </section>

        <!-- SECTION 2: Webhooks -->
        <section class="flex flex-col gap-6">
            <div class="flex flex-col gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
                <h3 class="text-lg font-bold text-slate-900 dark:text-white">Webhooks</h3>
                <p class="text-sm text-slate-500 dark:text-[#9f9db9]">Configure endpoints to receive real-time event notifications.</p>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <!-- Left: Configuration Form -->
                <div class="lg:col-span-1 flex flex-col gap-4">
                    <div class="bg-white dark:bg-[#181625] p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm h-full">
                        <h4 class="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <span class="material-symbols-outlined text-primary text-[20px]">webhook</span>
                            Add Endpoint
                        </h4>
                        <form class="flex flex-col gap-4">
                            <div class="flex flex-col gap-1.5">
                                <label class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400">Endpoint URL</label>
                                <input class="w-full bg-slate-50 dark:bg-[#121118] border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder-slate-400 dark:placeholder-gray-600" placeholder="https://api.yourdomain.com/webhooks" type="url"/>
                            </div>
                            <div class="flex flex-col gap-1.5">
                                <label class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400">Events</label>
                                <div class="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1 custom-scrollbar">
                                    <label class="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-[#1f1d2b] cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
                                        <input class="rounded border-slate-300 dark:border-slate-600 text-primary focus:ring-primary bg-transparent" type="checkbox"/>
                                        <span class="text-sm text-slate-700 dark:text-gray-300">user.created</span>
                                    </label>
                                    <label class="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-[#1f1d2b] cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
                                        <input checked class="rounded border-slate-300 dark:border-slate-600 text-primary focus:ring-primary bg-transparent" type="checkbox"/>
                                        <span class="text-sm text-slate-700 dark:text-gray-300">invoice.paid</span>
                                    </label>
                                    <label class="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-[#1f1d2b] cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
                                        <input checked class="rounded border-slate-300 dark:border-slate-600 text-primary focus:ring-primary bg-transparent" type="checkbox"/>
                                        <span class="text-sm text-slate-700 dark:text-gray-300">subscription.updated</span>
                                    </label>
                                </div>
                            </div>
                            <button class="mt-2 w-full flex items-center justify-center rounded-lg h-9 px-4 bg-primary hover:bg-emerald-600 text-white gap-2 text-sm font-medium transition-colors" type="button">
                                Save Endpoint
                            </button>
                        </form>
                    </div>
                </div>
                <!-- Right: Delivery Log -->
                <div class="lg:col-span-2 flex flex-col gap-4">
                    <div class="bg-white dark:bg-[#181625] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col h-full">
                        <div class="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#181625] flex justify-between items-center">
                            <h4 class="font-semibold text-slate-900 dark:text-white text-sm">Recent Deliveries</h4>
                            <button class="text-xs text-primary dark:text-indigo-400 font-medium hover:underline">View All Logs</button>
                        </div>
                        <div class="p-4">
                            <DataView
                                data={webhookLogs}
                                columns={[
                                    { id: 'status', header: 'Status', cell: webhookStatus },
                                    { id: 'url', header: 'Endpoint URL', accessorKey: 'url' },
                                    { id: 'time', header: 'Time', accessorKey: 'time' }
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</div>
