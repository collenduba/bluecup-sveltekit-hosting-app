<script lang="ts">
    // Feature Flags Logic
    let aiRollout = $state(25);
</script>

<div class="flex-1 overflow-y-auto custom-scrollbar w-full animate-fade-in-out">
    <div class="max-w-6xl mx-auto flex flex-col gap-6">
        <!-- Page Actions -->
        <div class="flex justify-end gap-4">
            <button class="flex items-center gap-2 bg-primary hover:bg-emerald-600 text-white dark:text-surface-darker px-5 py-2.5 rounded-lg font-bold text-sm transition-all shadow-lg shadow-primary/20">
                <span class="material-symbols-outlined text-[20px]">add</span>
                Create Flag
            </button>
        </div>

        <!-- Search & Filters -->
        <div class="flex flex-col lg:flex-row gap-4">
            <div class="flex-1 relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span class="material-symbols-outlined text-slate-400 dark:text-[#9db9ad]">search</span>
                </div>
                <input class="block w-full pl-10 pr-3 py-3 border-none rounded-xl leading-5 bg-white dark:bg-surface-dark text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-[#9db9ad] focus:outline-none focus:ring-2 focus:ring-primary/50 sm:text-sm shadow-sm" placeholder="Search keys (e.g., ai_assistant) or names..." type="text"/>
            </div>
            <div class="flex gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
                <button class="flex items-center px-4 py-2 rounded-lg bg-slate-200 dark:bg-surface-border text-slate-900 dark:text-white text-sm font-medium whitespace-nowrap border border-transparent hover:border-primary/50 transition-all">
                    All Stages
                </button>
                <button class="flex items-center px-4 py-2 rounded-lg bg-white dark:bg-surface-dark text-slate-500 dark:text-[#9db9ad] hover:text-slate-900 dark:hover:text-white text-sm font-medium whitespace-nowrap border border-transparent hover:border-slate-200 dark:hover:border-surface-border transition-all">
                    <span class="w-2 h-2 rounded-full bg-purple-500 mr-2"></span>
                    Alpha
                </button>
                <button class="flex items-center px-4 py-2 rounded-lg bg-white dark:bg-surface-dark text-slate-500 dark:text-[#9db9ad] hover:text-slate-900 dark:hover:text-white text-sm font-medium whitespace-nowrap border border-transparent hover:border-slate-200 dark:hover:border-surface-border transition-all">
                    <span class="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>
                    Beta
                </button>
                <button class="flex items-center px-4 py-2 rounded-lg bg-white dark:bg-surface-dark text-slate-500 dark:text-[#9db9ad] hover:text-slate-900 dark:hover:text-white text-sm font-medium whitespace-nowrap border border-transparent hover:border-slate-200 dark:hover:border-surface-border transition-all">
                    <span class="w-2 h-2 rounded-full bg-primary mr-2"></span>
                    GA
                </button>
            </div>
        </div>

        <!-- Feature Flag List -->
        <div class="flex flex-col gap-4">
            <!-- Expanded Active Item -->
            <div class="bg-white dark:bg-surface-dark border border-primary/30 rounded-xl overflow-hidden shadow-2xl shadow-primary/5 transition-all">
                <!-- Header / Summary Row -->
                <div class="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-surface-border bg-slate-50 dark:bg-surface-darker/30">
                    <div class="flex items-start gap-4">
                        <div class="mt-1">
                            <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg">
                                <span class="material-symbols-outlined">auto_awesome</span>
                            </div>
                        </div>
                        <div>
                            <div class="flex items-center gap-3 mb-1">
                                <h3 class="text-slate-900 dark:text-white text-lg font-bold">AI Assistant Module</h3>
                                <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30">Beta</span>
                            </div>
                            <p class="font-mono text-xs text-slate-500 dark:text-[#9db9ad]">key: ai_assistant_v2</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-6">
                        <div class="hidden md:flex flex-col items-end gap-1">
                            <span class="text-xs text-slate-500 dark:text-[#9db9ad] font-medium uppercase tracking-wider">Rollout</span>
                            <span class="text-slate-900 dark:text-white font-mono font-bold">{aiRollout}%</span>
                        </div>
                        <div class="h-8 w-[1px] bg-slate-200 dark:bg-surface-border hidden md:block"></div>
                        <div class="flex items-center gap-3">
                            <span class="text-sm font-medium text-slate-900 dark:text-white">Enabled</span>
                            <button aria-checked="true" class="relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface-dark bg-primary" role="switch">
                                <span class="translate-x-5 pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"></span>
                            </button>
                        </div>
                    </div>
                </div>
                <!-- Expanded Settings Panel -->
                <div class="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <!-- Left Column: Strategy -->
                    <div class="lg:col-span-7 flex flex-col gap-8">
                        <!-- Release Stage -->
                        <div>
                            <label class="block text-sm font-medium text-slate-500 dark:text-[#9db9ad] mb-3 uppercase tracking-wider">Release Stage</label>
                            <div class="bg-slate-100 dark:bg-surface-darker p-1 rounded-lg inline-flex w-full md:w-auto border border-slate-200 dark:border-surface-border">
                                <button class="flex-1 md:flex-none px-6 py-2 rounded-md text-sm font-medium text-slate-500 dark:text-[#9db9ad] hover:text-slate-900 dark:hover:text-white transition-colors">Alpha</button>
                                <button class="flex-1 md:flex-none px-6 py-2 rounded-md bg-white dark:bg-surface-border text-slate-900 dark:text-white text-sm font-bold shadow-sm ring-1 ring-black/5 dark:ring-white/10">Beta</button>
                                <button class="flex-1 md:flex-none px-6 py-2 rounded-md text-sm font-medium text-slate-500 dark:text-[#9db9ad] hover:text-slate-900 dark:hover:text-white transition-colors">General Availability</button>
                            </div>
                        </div>
                        <!-- Rollout Slider -->
                        <div>
                            <div class="flex justify-between items-end mb-4">
                                <label class="block text-sm font-medium text-slate-500 dark:text-[#9db9ad] uppercase tracking-wider">Percentage Rollout</label>
                                <span class="text-2xl font-bold text-primary font-mono">{aiRollout}%</span>
                            </div>
                            <div class="relative h-6 flex items-center">
                                <div class="absolute w-full h-2 bg-slate-200 dark:bg-surface-border rounded-full overflow-hidden">
                                    <div class="h-full bg-primary" style="width: {aiRollout}%"></div>
                                </div>
                                <input class="w-full absolute z-10 opacity-0 cursor-pointer h-full" max="100" min="0" type="range" bind:value={aiRollout}/>
                                <div class="absolute -translate-x-1/2 w-5 h-5 bg-white border-2 border-primary rounded-full shadow-lg z-0 pointer-events-none" style="left: {aiRollout}%"></div>
                            </div>
                            <p class="text-xs text-slate-500 dark:text-[#9db9ad] mt-2">Applies to {aiRollout}% of the user base randomly based on User ID hash.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
