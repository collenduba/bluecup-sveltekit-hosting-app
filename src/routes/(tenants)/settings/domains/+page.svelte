<script lang="ts">
    import DataView from '$lib/primitives/ui/data-view/DataView.svelte';
    import { Copy } from '@lucide/svelte';
    import { toast } from 'svelte-sonner';

    const dnsRecords = [
        { type: 'CNAME', host: '@', value: 'ingress.saas-platform.com' },
        { type: 'TXT', host: '_verification', value: 'verify-token-8f72a9c1-02b4' }
    ];

    function copyToClipboard(text: string) {
        navigator.clipboard.writeText(text);
        toast.success('Copied to clipboard');
    }
</script>

{#snippet typeCell(record: any)}
	<span
		class="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-purple-100 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20 text-xs font-bold"
		>{record.type}</span
	>
{/snippet}

{#snippet copyAction(record: any)}
	<button
		class="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-400 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors"
		onclick={() => copyToClipboard(record.value)}
		title="Copy to clipboard"
	>
		<Copy class="size-4" />
	</button>
{/snippet}

<div class="flex flex-col h-full animate-fade-in-out">
    <!-- Main Content -->
    <div class="layout-container flex h-full grow flex-col max-w-[1000px] mx-auto w-full px-6 py-8 md:px-12 z-10">
        <!-- Wizard Progress -->
        <div class="mb-10">
            <div class="flex justify-between items-end mb-3">
                <p class="text-primary text-sm font-semibold uppercase tracking-wider">Step 2 of 3</p>
                <p class="text-slate-900 dark:text-white font-medium">DNS Configuration</p>
            </div>
            <div class="h-1.5 w-full bg-slate-200 dark:bg-[#2f453a] rounded-full overflow-hidden">
                <div class="h-full bg-primary rounded-full transition-all duration-500 ease-out" style="width: 66%"></div>
            </div>
            <div class="flex justify-between mt-2 text-xs text-slate-500 font-medium">
                <span>Domain Entry</span>
                <span class="text-slate-900 dark:text-white">Configure DNS</span>
                <span>Verify & SSL</span>
            </div>
        </div>

        <!-- Wizard Card -->
        <div class="flex flex-col bg-white dark:bg-[#1c2e26] border border-slate-200 dark:border-[#2f453a] rounded-2xl overflow-hidden shadow-2xl shadow-black/5 dark:shadow-black/20">
            <!-- Step 1 Recap (Editable) -->
            <div class="p-6 md:p-8 border-b border-slate-200 dark:border-[#2f453a] bg-slate-50 dark:bg-black/20">
                <div class="flex flex-col md:flex-row gap-6 md:items-end justify-between">
                    <div class="flex-1 max-w-md">
                        <label class="block text-slate-500 dark:text-gray-400 text-sm font-medium mb-2">Custom Domain</label>
                        <div class="relative group">
                            <input class="w-full bg-white dark:bg-[#101915] border border-slate-200 dark:border-[#2f453a] rounded-lg py-3 px-4 text-slate-900 dark:text-white font-medium focus:ring-1 focus:ring-primary focus:border-primary disabled:opacity-75 disabled:cursor-not-allowed transition-all" disabled type="text" value="app.mycompany.com"/>
                            <span class="material-symbols-outlined absolute right-3 top-3 text-primary text-[20px]">check_circle</span>
                        </div>
                    </div>
                    <button class="text-sm text-slate-500 dark:text-gray-400 hover:text-primary dark:hover:text-white font-medium underline decoration-slate-300 dark:decoration-gray-600 hover:decoration-primary dark:hover:decoration-white underline-offset-4 transition-all">Change Domain</button>
                </div>
            </div>

            <!-- Step 2 Content: DNS Table -->
            <div class="p-6 md:p-8">
                <div class="mb-6 flex items-start gap-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20">
                    <span class="material-symbols-outlined text-blue-500 dark:text-blue-400 mt-0.5">info</span>
                    <div>
                        <h4 class="text-blue-700 dark:text-blue-100 font-medium text-sm">Action Required</h4>
                        <p class="text-blue-600/80 dark:text-blue-200/70 text-sm mt-1">Log in to your DNS provider (like GoDaddy, Cloudflare, or Namecheap) and add the following records to verify ownership.</p>
                    </div>
                </div>

                <div class="mb-8">
                    <DataView
                        data={dnsRecords}
                        columns={[
                            { id: 'type', header: 'Type', cell: typeCell },
                            { id: 'host', header: 'Host / Name', accessorKey: 'host' },
                            { id: 'value', header: 'Value / Data', accessorKey: 'value' },
                            { id: 'action', header: '', cell: copyAction }
                        ]}
                    />
                </div>

                <!-- Step 3 / Verification Status Preview -->
                <div class="flex flex-col md:flex-row items-center justify-between gap-6 pt-2 border-t border-slate-200 dark:border-[#2f453a]/50">
                    <div class="flex items-center gap-3">
                        <div class="h-2 w-2 rounded-full bg-yellow-500 animate-pulse"></div>
                        <span class="text-sm text-slate-500 dark:text-gray-400">SSL Certificate: <span class="text-yellow-600 dark:text-yellow-500 font-medium">Pending Issuance</span></span>
                    </div>
                    <div class="flex items-center gap-3 w-full md:w-auto">
                        <button class="flex-1 md:flex-none px-6 py-3 rounded-lg border border-slate-200 dark:border-[#2f453a] text-slate-700 dark:text-white text-sm font-medium hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                            Save for Later
                        </button>
                        <button class="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-emerald-600 text-white dark:text-background-dark text-sm font-bold transition-all shadow-lg shadow-primary/20">
                            <span class="hidden sm:inline">Verify Configuration</span>
                            <span class="sm:hidden">Verify</span>
                            <span class="material-symbols-outlined text-[18px] font-bold">arrow_forward</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div class="mt-6 flex justify-center">
            <a class="text-xs text-slate-500 dark:text-gray-500 hover:text-slate-800 dark:hover:text-gray-300 transition-colors flex items-center gap-1" href="#">
                <span class="material-symbols-outlined text-[14px]">help</span>
                Trouble connecting? Read our guide
            </a>
        </div>
    </div>
</div>
