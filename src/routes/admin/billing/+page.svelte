<script lang="ts">
    import DataView from '$lib/primitives/ui/data-view/DataView.svelte';
    // Admin Billing Logic
</script>

{#snippet tenantCell(org: any)}
	<div class="flex items-center gap-3">
		<div class="bg-primary/20 p-2 rounded-lg">
			<span class="material-symbols-outlined text-primary text-[18px]">business</span>
		</div>
		<div>
			<p class="text-slate-900 dark:text-white font-bold text-sm">{org.name}</p>
			<p class="text-slate-500 dark:text-[#5c7a6e] text-xs">{org.slug}.nexus.com</p>
		</div>
	</div>
{/snippet}

{#snippet planBadge(org: any)}
	<span
		class="inline-flex items-center px-2 py-1 rounded bg-slate-200 dark:bg-[#9db9ad]/10 text-slate-700 dark:text-[#9db9ad] text-xs font-bold border border-slate-300 dark:border-[#9db9ad]/20"
		>Enterprise</span
	>
{/snippet}

<div class="flex-1 overflow-y-auto w-full animate-fade-in-out">
    <div class="mx-auto max-w-7xl flex flex-col gap-6">
        <!-- Page Actions -->
        <div class="flex justify-end gap-3">
            <a href="/admin/billing/products" class="flex items-center gap-2 px-4 h-10 bg-white dark:bg-[#283932] hover:bg-slate-50 dark:hover:bg-[#32473f] text-slate-700 dark:text-white rounded-lg text-sm font-bold transition-colors border border-slate-200 dark:border-[#3e5248]">
                <span class="material-symbols-outlined text-[18px]">package</span>
                <span>Manage Products</span>
            </a>
            <button class="flex items-center gap-2 px-4 h-10 bg-white dark:bg-[#283932] hover:bg-slate-50 dark:hover:bg-[#32473f] text-slate-700 dark:text-white rounded-lg text-sm font-bold transition-colors border border-slate-200 dark:border-[#3e5248]">
                <span class="material-symbols-outlined text-[18px]">calendar_today</span>
                <span>Oct 2023</span>
            </button>
            <button class="flex items-center gap-2 px-4 h-10 bg-primary hover:bg-primary/90 text-[#10221a] rounded-lg text-sm font-bold transition-colors shadow-[0_0_15px_rgba(17,212,131,0.2)]">
                <span class="material-symbols-outlined text-[18px]">download</span>
                <span>Export Report</span>
            </button>
        </div>

        <!-- KPI Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <!-- MRR -->
            <div class="flex flex-col gap-3 rounded-xl p-5 bg-white dark:bg-[#1A2C24] border border-slate-200 dark:border-[#283932] shadow-sm dark:shadow-lg hover:border-primary/30 transition-colors group">
                <div class="flex justify-between items-start">
                    <p class="text-slate-500 dark:text-[#9db9ad] text-xs font-bold uppercase tracking-wider">MRR</p>
                    <span class="material-symbols-outlined text-primary bg-primary/10 rounded-full p-1 text-[16px]">trending_up</span>
                </div>
                <div>
                    <p class="text-slate-900 dark:text-white text-3xl font-bold tracking-tight">$42,500</p>
                    <div class="flex items-center gap-1 mt-1">
                        <span class="text-primary text-xs font-bold bg-primary/10 px-1.5 py-0.5 rounded">+12%</span>
                        <span class="text-slate-400 dark:text-[#5c7a6e] text-xs">vs last month</span>
                    </div>
                </div>
            </div>
            <!-- ARR -->
            <div class="flex flex-col gap-3 rounded-xl p-5 bg-white dark:bg-[#1A2C24] border border-slate-200 dark:border-[#283932] shadow-sm dark:shadow-lg hover:border-primary/30 transition-colors">
                <div class="flex justify-between items-start">
                    <p class="text-slate-500 dark:text-[#9db9ad] text-xs font-bold uppercase tracking-wider">ARR</p>
                    <span class="material-symbols-outlined text-slate-400 dark:text-[#9db9ad] bg-slate-100 dark:bg-[#283932] rounded-full p-1 text-[16px]">calendar_month</span>
                </div>
                <div>
                    <p class="text-slate-900 dark:text-white text-3xl font-bold tracking-tight">$510,000</p>
                    <div class="flex items-center gap-1 mt-1">
                        <span class="text-primary text-xs font-bold bg-primary/10 px-1.5 py-0.5 rounded">+5%</span>
                        <span class="text-slate-400 dark:text-[#5c7a6e] text-xs">YTD Growth</span>
                    </div>
                </div>
            </div>
            <!-- Churn -->
            <div class="flex flex-col gap-3 rounded-xl p-5 bg-white dark:bg-[#1A2C24] border border-slate-200 dark:border-[#283932] shadow-sm dark:shadow-lg hover:border-primary/30 transition-colors">
                <div class="flex justify-between items-start">
                    <p class="text-slate-500 dark:text-[#9db9ad] text-xs font-bold uppercase tracking-wider">Churn Rate</p>
                    <span class="material-symbols-outlined text-[#fa5538] bg-[#fa5538]/10 rounded-full p-1 text-[16px]">trending_down</span>
                </div>
                <div>
                    <p class="text-slate-900 dark:text-white text-3xl font-bold tracking-tight">2.1%</p>
                    <div class="flex items-center gap-1 mt-1">
                        <span class="text-primary text-xs font-bold bg-primary/10 px-1.5 py-0.5 rounded">-0.2%</span>
                        <span class="text-slate-400 dark:text-[#5c7a6e] text-xs">improvement</span>
                    </div>
                </div>
            </div>
            <!-- Net Revenue -->
            <div class="flex flex-col gap-3 rounded-xl p-5 bg-white dark:bg-[#1A2C24] border border-slate-200 dark:border-[#283932] shadow-sm dark:shadow-lg hover:border-primary/30 transition-colors">
                <div class="flex justify-between items-start">
                    <p class="text-slate-500 dark:text-[#9db9ad] text-xs font-bold uppercase tracking-wider">Net Revenue</p>
                    <span class="material-symbols-outlined text-primary bg-primary/10 rounded-full p-1 text-[16px]">payments</span>
                </div>
                <div>
                    <p class="text-slate-900 dark:text-white text-3xl font-bold tracking-tight">$38,400</p>
                    <div class="flex items-center gap-1 mt-1">
                        <span class="text-primary text-xs font-bold bg-primary/10 px-1.5 py-0.5 rounded">+8%</span>
                        <span class="text-slate-400 dark:text-[#5c7a6e] text-xs">after fees</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Main Chart Section -->
        <div class="rounded-xl bg-white dark:bg-[#1A2C24] border border-slate-200 dark:border-[#283932] p-6 shadow-sm dark:shadow-lg">
            <div class="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                <div>
                    <h3 class="text-slate-900 dark:text-white text-lg font-bold">Revenue Growth</h3>
                    <p class="text-slate-500 dark:text-[#9db9ad] text-xs mt-1">Gross volume vs Net volume over time</p>
                </div>
                <div class="flex p-1 bg-slate-100 dark:bg-[#111815] rounded-lg border border-slate-200 dark:border-[#283932]">
                    <button class="px-3 py-1 rounded text-xs font-medium bg-white dark:bg-[#283932] text-slate-900 dark:text-white shadow-sm">12M</button>
                    <button class="px-3 py-1 rounded text-xs font-medium text-slate-500 dark:text-[#9db9ad] hover:text-slate-900 dark:hover:text-white">30D</button>
                    <button class="px-3 py-1 rounded text-xs font-medium text-slate-500 dark:text-[#9db9ad] hover:text-slate-900 dark:hover:text-white">7D</button>
                </div>
            </div>
            <!-- CSS/SVG Chart -->
            <div class="w-full h-[300px] relative">
                <!-- Y Axis Labels -->
                <div class="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-[10px] text-slate-400 dark:text-[#5c7a6e] font-medium font-mono text-right pr-2 border-r border-slate-200 dark:border-[#283932] w-10">
                    <span>$60k</span>
                    <span>$45k</span>
                    <span>$30k</span>
                    <span>$15k</span>
                    <span>0</span>
                </div>
                <!-- Chart Area -->
                <div class="absolute left-10 right-0 top-2 bottom-6 pl-4">
                    <!-- Grid Lines -->
                    <div class="w-full h-full flex flex-col justify-between">
                        <div class="w-full h-px bg-slate-100 dark:bg-[#283932] border-t border-dashed border-slate-200 dark:border-[#283932]/50"></div>
                        <div class="w-full h-px bg-slate-100 dark:bg-[#283932] border-t border-dashed border-slate-200 dark:border-[#283932]/50"></div>
                        <div class="w-full h-px bg-slate-100 dark:bg-[#283932] border-t border-dashed border-slate-200 dark:border-[#283932]/50"></div>
                        <div class="w-full h-px bg-slate-100 dark:bg-[#283932] border-t border-dashed border-slate-200 dark:border-[#283932]/50"></div>
                        <div class="w-full h-px bg-slate-200 dark:bg-[#283932]"></div>
                    </div>
                    <!-- Lines (SVG) -->
                    <svg class="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                        <!-- Gradient Fill -->
                        <defs>
                            <lineargradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0%" stop-color="#11d483" stop-opacity="0.2"></stop>
                                <stop offset="100%" stop-color="#11d483" stop-opacity="0"></stop>
                            </lineargradient>
                        </defs>
                        <path d="M0,80 C10,75 20,60 30,65 C40,70 50,40 60,35 C70,30 80,45 90,25 L100,10 L100,100 L0,100 Z" fill="url(#gradient)" stroke="none"></path>
                        <!-- Main Line -->
                        <path d="M0,80 C10,75 20,60 30,65 C40,70 50,40 60,35 C70,30 80,45 90,25 L100,10" fill="none" stroke="#11d483" stroke-linecap="round" stroke-width="2" vector-effect="non-scaling-stroke"></path>
                        <!-- Secondary Line (Net Revenue) - thinner and dashed -->
                        <path d="M0,90 C15,85 25,75 35,78 C45,80 55,60 65,55 C75,50 85,60 95,45 L100,40" fill="none" stroke="#9db9ad" stroke-dasharray="3,3" stroke-width="1.5" vector-effect="non-scaling-stroke"></path>
                        <!-- Tooltip Point Example -->
                        <circle class="hover:r-2 transition-all cursor-pointer" cx="60" cy="35" fill="#1A2C24" r="1.5" stroke="#11d483" stroke-width="0.5"></circle>
                    </svg>
                    <!-- Tooltip (Static Visual) -->
                    <div class="absolute left-[58%] top-[25%] -translate-x-1/2 bg-slate-900 dark:bg-[#111815] border border-primary/30 text-white text-xs p-2 rounded shadow-xl z-10 pointer-events-none">
                        <p class="font-bold text-white">$52,430</p>
                        <p class="text-[10px] text-[#9db9ad]">Sep 21</p>
                    </div>
                </div>
                <!-- X Axis Labels -->
                <div class="absolute left-10 right-0 bottom-0 flex justify-between text-[10px] text-slate-400 dark:text-[#5c7a6e] font-medium font-mono pl-4 pt-2">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                    <span>Jun</span>
                    <span>Jul</span>
                    <span>Aug</span>
                    <span>Sep</span>
                    <span>Oct</span>
                    <span>Nov</span>
                    <span>Dec</span>
                </div>
            </div>
        </div>

        <!-- Bottom Split Section -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Donut Chart Card -->
            <div class="rounded-xl bg-white dark:bg-[#1A2C24] border border-slate-200 dark:border-[#283932] p-6 shadow-sm dark:shadow-lg flex flex-col">
                <h3 class="text-slate-900 dark:text-white text-lg font-bold mb-6">Revenue by Plan</h3>
                <div class="flex-1 flex flex-col items-center justify-center gap-6">
                    <!-- Donut Chart -->
                    <div class="relative size-48 rounded-full" style="background: conic-gradient(#11d483 0% 40%, #283932 40% 70%, #9db9ad 70% 100%);">
                        <div class="absolute inset-0 m-auto size-32 bg-white dark:bg-[#1A2C24] rounded-full flex flex-col items-center justify-center">
                            <span class="text-3xl font-bold text-slate-900 dark:text-white">40%</span>
                            <span class="text-xs text-slate-500 dark:text-[#9db9ad] uppercase tracking-wide">Pro Plan</span>
                        </div>
                    </div>
                    <!-- Legend -->
                    <div class="w-full flex justify-center gap-4 text-xs">
                        <div class="flex items-center gap-2">
                            <div class="size-2 rounded-full bg-primary"></div>
                            <span class="text-slate-700 dark:text-white">Pro</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <div class="size-2 rounded-full bg-slate-400 dark:bg-[#9db9ad]"></div>
                            <span class="text-slate-700 dark:text-white">Enterprise</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <div class="size-2 rounded-full bg-slate-700 dark:bg-[#283932]"></div>
                            <span class="text-slate-500 dark:text-[#9db9ad]">Basic</span>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Top Tenants List -->
            <div class="rounded-xl bg-white dark:bg-[#1A2C24] border border-slate-200 dark:border-[#283932] p-0 shadow-sm dark:shadow-lg lg:col-span-2 flex flex-col overflow-hidden">
                <div class="p-6 border-b border-slate-200 dark:border-[#283932] flex justify-between items-center">
                    <h3 class="text-slate-900 dark:text-white text-lg font-bold">Top Performing Tenants</h3>
                    <button class="text-primary text-sm font-bold hover:underline">View All</button>
                </div>
                <div class="p-4">
                    <DataView
                        data={[{ name: 'Acme Corp', slug: 'acme', users: 124, ltv: '$12,450' }]}
                        columns={[
                            { id: 'tenant', header: 'Tenant Name', cell: tenantCell },
                            { id: 'plan', header: 'Plan', cell: planBadge },
                            { id: 'users', header: 'Users', accessorKey: 'users' },
                            { id: 'ltv', header: 'LTV', accessorKey: 'ltv' }
                        ]}
                    />
                </div>
            </div>
        </div>
    </div>
</div>