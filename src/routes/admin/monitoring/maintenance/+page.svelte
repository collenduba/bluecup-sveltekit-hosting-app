<script lang="ts">
    // Admin Maintenance Center Logic
    let scope = $state('global');
</script>

<div class="flex-1 overflow-y-auto w-full animate-fade-in-out">
    <div class="max-w-[1200px] mx-auto flex flex-col gap-6 pb-8">
        <!-- Page Actions -->
        <div class="flex justify-end gap-3 py-2">
            <button class="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-white dark:bg-[#393028] text-slate-900 dark:text-white text-sm font-bold border border-slate-200 dark:border-[#54473b] hover:bg-slate-50 dark:hover:bg-[#4a3f34]">
                <span class="material-symbols-outlined mr-2 text-sm">history</span>
                Audit Logs
            </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column: Controls -->
            <div class="lg:col-span-2 flex flex-col gap-6">
                <!-- Section: Immediate Lockdown -->
                <div class="rounded-xl border border-primary/40 bg-primary/5 p-6 border-dashed">
                    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div class="flex flex-col gap-1">
                            <div class="flex items-center gap-2">
                                <span class="material-symbols-outlined text-primary">warning</span>
                                <p class="text-slate-900 dark:text-white text-lg font-bold">Immediate System Lockdown</p>
                            </div>
                            <p class="text-slate-500 dark:text-[#b9ab9d] text-sm font-normal leading-normal max-w-xl">
                                Enabling this will immediately terminate all active sessions and display the maintenance page to all users globally. Use only for critical emergencies.
                            </p>
                        </div>
                        <label class="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-slate-200 dark:bg-[#393028] p-0.5 has-[:checked]:justify-end has-[:checked]:bg-primary transition-all duration-300">
                            <div class="h-full w-[27px] rounded-full bg-white shadow-lg"></div>
                            <input class="invisible absolute" type="checkbox"/>
                        </label>
                    </div>
                </div>
                <!-- Section: Scheduler -->
                <div class="rounded-xl border border-slate-200 dark:border-[#393028] bg-white dark:bg-[#1c1814] p-6 shadow-sm">
                    <h2 class="text-slate-900 dark:text-white text-xl font-bold mb-6 flex items-center gap-2">
                        <span class="material-symbols-outlined text-primary">calendar_month</span>
                        Maintenance Scheduler
                    </h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div>
                            <label class="block text-sm font-medium text-slate-500 dark:text-[#b9ab9d] mb-2">Start Date & Time</label>
                            <div class="flex items-center bg-slate-50 dark:bg-[#2b2520] rounded-lg border border-slate-200 dark:border-[#393028] px-3 py-2">
                                <span class="material-symbols-outlined text-slate-400 dark:text-[#b9ab9d] mr-2">event</span>
                                <input class="bg-transparent border-none text-slate-900 dark:text-white focus:ring-0 w-full text-sm" type="text" value="Oct 24, 2023 - 02:00 AM"/>
                            </div>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-slate-500 dark:text-[#b9ab9d] mb-2">Expected Duration</label>
                            <div class="flex items-center bg-slate-50 dark:bg-[#2b2520] rounded-lg border border-slate-200 dark:border-[#393028] px-3 py-2">
                                <span class="material-symbols-outlined text-slate-400 dark:text-[#b9ab9d] mr-2">timer</span>
                                <select class="bg-transparent border-none text-slate-900 dark:text-white focus:ring-0 w-full text-sm">
                                    <option>30 Minutes</option>
                                    <option selected>1 Hour</option>
                                    <option>2 Hours</option>
                                    <option>4 Hours</option>
                                    <option>Custom...</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <!-- Calendar Component Integration -->
                    <div class="bg-slate-50 dark:bg-[#2b2520] rounded-lg p-4 border border-slate-200 dark:border-[#393028]">
                        <div class="flex flex-wrap items-center justify-center gap-6">
                            <div class="flex min-w-full md:min-w-0 flex-1 flex-col gap-0.5">
                                <div class="flex items-center p-1 justify-between mb-2">
                                    <button class="p-1 hover:bg-slate-200 dark:hover:bg-[#393028] rounded"><span class="material-symbols-outlined text-slate-600 dark:text-white">chevron_left</span></button>
                                    <p class="text-slate-900 dark:text-white text-sm font-bold">October 2023</p>
                                    <button class="p-1 hover:bg-slate-200 dark:hover:bg-[#393028] rounded"><span class="material-symbols-outlined text-slate-600 dark:text-white">chevron_right</span></button>
                                </div>
                                <div class="grid grid-cols-7 text-center">
                                    <p class="text-slate-400 dark:text-[#b9ab9d] text-[11px] font-bold pb-2">S</p><p class="text-slate-400 dark:text-[#b9ab9d] text-[11px] font-bold pb-2">M</p><p class="text-slate-400 dark:text-[#b9ab9d] text-[11px] font-bold pb-2">T</p><p class="text-slate-400 dark:text-[#b9ab9d] text-[11px] font-bold pb-2">W</p><p class="text-slate-400 dark:text-[#b9ab9d] text-[11px] font-bold pb-2">T</p><p class="text-slate-400 dark:text-[#b9ab9d] text-[11px] font-bold pb-2">F</p><p class="text-slate-400 dark:text-[#b9ab9d] text-[11px] font-bold pb-2">S</p>
                                    <!-- Days -->
                                    <button class="h-9 w-full text-slate-300 dark:text-white/40 text-xs">27</button><button class="h-9 w-full text-slate-300 dark:text-white/40 text-xs">28</button><button class="h-9 w-full text-slate-300 dark:text-white/40 text-xs">29</button><button class="h-9 w-full text-slate-300 dark:text-white/40 text-xs">30</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">1</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">2</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">3</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">4</button>
                                    <button class="h-9 w-full text-primary dark:text-white text-xs bg-primary/20 border border-primary/50 rounded">5</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">6</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">7</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">8</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">9</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">10</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">11</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">12</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">13</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">14</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">15</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">16</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">17</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">18</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">19</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">20</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">21</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">22</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">23</button>
                                    <button class="h-9 w-full bg-primary text-white dark:text-background-dark font-bold text-xs rounded-full">24</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">25</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">26</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">27</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">28</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">29</button>
                                    <button class="h-9 w-full text-slate-700 dark:text-white text-xs hover:bg-slate-200 dark:hover:bg-white/10 rounded">30</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- Section: Communication & Scope -->
                <div class="rounded-xl border border-slate-200 dark:border-[#393028] bg-white dark:bg-[#1c1814] p-6 shadow-sm">
                    <h2 class="text-slate-900 dark:text-white text-xl font-bold mb-6 flex items-center gap-2">
                        <span class="material-symbols-outlined text-primary">campaign</span>
                        Public Messaging & Scope
                    </h2>
                    <div class="space-y-6">
                        <div>
                            <label class="block text-sm font-medium text-slate-500 dark:text-[#b9ab9d] mb-2">Maintenance Message</label>
                            <div class="rounded-lg border border-slate-200 dark:border-[#393028] bg-slate-50 dark:bg-[#2b2520] overflow-hidden">
                                <div class="flex gap-4 p-2 border-b border-slate-200 dark:border-[#393028] bg-slate-100 dark:bg-[#393028]/30">
                                    <button class="text-slate-500 dark:text-[#b9ab9d] hover:text-slate-900 dark:hover:text-white p-1"><span class="material-symbols-outlined text-sm">format_bold</span></button>
                                    <button class="text-slate-500 dark:text-[#b9ab9d] hover:text-slate-900 dark:hover:text-white p-1"><span class="material-symbols-outlined text-sm">format_italic</span></button>
                                    <button class="text-slate-500 dark:text-[#b9ab9d] hover:text-slate-900 dark:hover:text-white p-1"><span class="material-symbols-outlined text-sm">link</span></button>
                                    <div class="w-px h-4 bg-slate-300 dark:bg-[#54473b] my-auto"></div>
                                    <button class="text-slate-500 dark:text-[#b9ab9d] hover:text-slate-900 dark:hover:text-white p-1"><span class="material-symbols-outlined text-sm">image</span></button>
                                </div>
                                <textarea class="w-full bg-transparent border-none text-slate-900 dark:text-white focus:ring-0 p-4 min-h-[120px] text-sm" placeholder="e.g. We're performing scheduled upgrades to improve your experience. We'll be back online in 60 minutes.">We're performing scheduled upgrades to improve your experience. We'll be back online soon! Thank you for your patience.</textarea>
                            </div>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-slate-500 dark:text-[#b9ab9d] mb-3">Target Scope</label>
                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <label class="flex items-center gap-3 p-3 rounded-lg border border-primary bg-primary/10 cursor-pointer">
                                    <input checked bind:group={scope} value="global" class="text-primary focus:ring-0 bg-transparent" name="scope" type="radio"/>
                                    <span class="text-sm font-medium text-slate-900 dark:text-white">Global (All Users)</span>
                                </label>
                                <label class="flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-[#393028] bg-slate-50 dark:bg-[#2b2520] hover:bg-slate-100 dark:hover:bg-[#393028] cursor-pointer transition-colors">
                                    <input bind:group={scope} value="tier" class="text-primary focus:ring-0 bg-transparent" name="scope" type="radio"/>
                                    <span class="text-sm font-medium text-slate-900 dark:text-white">Specific Tiers</span>
                                </label>
                                <label class="flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-[#393028] bg-slate-50 dark:bg-[#2b2520] hover:bg-slate-100 dark:hover:bg-[#393028] cursor-pointer transition-colors">
                                    <input bind:group={scope} value="tenant" class="text-primary focus:ring-0 bg-transparent" name="scope" type="radio"/>
                                    <span class="text-sm font-medium text-slate-900 dark:text-white">Single Tenant</span>
                                </label>
                            </div>
                        </div>
                    </div>
                    <div class="mt-8 flex justify-end gap-3">
                        <button class="px-6 py-2.5 rounded-lg border border-slate-300 dark:border-[#54473b] text-slate-700 dark:text-white font-bold text-sm">Reset</button>
                        <button class="px-6 py-2.5 rounded-lg bg-primary text-white dark:text-background-dark font-bold text-sm shadow-lg shadow-primary/20">Schedule Maintenance</button>
                    </div>
                </div>
            </div>
            <!-- Right Column: Summary & Preview -->
            <div class="flex flex-col gap-6">
                <!-- Live Preview Card -->
                <div class="rounded-xl border border-slate-200 dark:border-[#393028] bg-white dark:bg-[#1c1814] overflow-hidden shadow-md">
                    <div class="px-4 py-3 border-b border-slate-200 dark:border-[#393028] bg-slate-50 dark:bg-[#2b2520] flex items-center justify-between">
                        <span class="text-xs font-bold text-slate-500 dark:text-[#b9ab9d] uppercase tracking-widest">Public Preview</span>
                        <div class="flex gap-1">
                            <div class="size-2 rounded-full bg-red-500/50"></div>
                            <div class="size-2 rounded-full bg-yellow-500/50"></div>
                            <div class="size-2 rounded-full bg-green-500/50"></div>
                        </div>
                    </div>
                    <div class="p-8 flex flex-col items-center text-center">
                        <div class="size-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                            <span class="material-symbols-outlined text-primary text-4xl">engineering</span>
                        </div>
                        <h3 class="text-xl font-bold mb-2 text-slate-900 dark:text-white">We'll be back soon!</h3>
                        <p class="text-slate-500 dark:text-[#b9ab9d] text-sm leading-relaxed mb-6">
                            We're performing scheduled upgrades to improve your experience. We'll be back online soon! Thank you for your patience.
                        </p>
                        <div class="w-full h-1 bg-slate-200 dark:bg-[#393028] rounded-full overflow-hidden">
                            <div class="w-1/3 h-full bg-primary"></div>
                        </div>
                        <p class="text-[10px] text-slate-400 dark:text-[#b9ab9d] mt-2 uppercase tracking-tighter">Est. Completion: 12:45 PM GMT</p>
                    </div>
                </div>
                <!-- Quick Stats / Active Jobs -->
                <div class="rounded-xl border border-slate-200 dark:border-[#393028] bg-white dark:bg-[#1c1814] p-5 shadow-sm">
                    <h4 class="text-sm font-bold mb-4 uppercase text-slate-500 dark:text-[#b9ab9d] tracking-widest">Next Scheduled Window</h4>
                    <div class="space-y-4">
                        <div class="flex items-start gap-3">
                            <div class="size-8 rounded bg-slate-100 dark:bg-[#393028] flex items-center justify-center shrink-0">
                                <span class="material-symbols-outlined text-sm text-primary">update</span>
                            </div>
                            <div>
                                <p class="text-sm font-bold text-slate-900 dark:text-white">Database Migration</p>
                                <p class="text-xs text-slate-500 dark:text-[#b9ab9d]">Oct 28, 04:00 AM</p>
                                <p class="text-[10px] text-primary font-bold mt-1">IN 4 DAYS</p>
                            </div>
                        </div>
                        <div class="pt-4 border-t border-slate-200 dark:border-[#393028]">
                            <div class="flex justify-between items-center text-xs mb-2">
                                <span class="text-slate-500 dark:text-[#b9ab9d]">Target Tier:</span>
                                <span class="text-slate-900 dark:text-white font-medium">Global</span>
                            </div>
                            <div class="flex justify-between items-center text-xs mb-2">
                                <span class="text-slate-500 dark:text-[#b9ab9d]">Impact:</span>
                                <span class="text-slate-900 dark:text-white font-medium">All sessions closed</span>
                            </div>
                            <div class="flex justify-between items-center text-xs">
                                <span class="text-slate-500 dark:text-[#b9ab9d]">Auto-Restart:</span>
                                <span class="text-green-600 dark:text-green-500 font-medium">Enabled</span>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- Help/Notice -->
                <div class="p-4 rounded-xl bg-orange-50 dark:bg-[#ec7f13]/10 border border-orange-200 dark:border-[#ec7f13]/30">
                    <div class="flex gap-3">
                        <span class="material-symbols-outlined text-primary">info</span>
                        <div>
                            <p class="text-xs font-bold text-primary mb-1 uppercase tracking-wider">Note to Super-Admin</p>
                            <p class="text-xs text-slate-600 dark:text-[#b9ab9d] leading-relaxed">
                                Maintenance mode does not apply to users with the <span class="text-slate-900 dark:text-white font-bold">bypass_maintenance</span> permission (e.g., support staff).
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
