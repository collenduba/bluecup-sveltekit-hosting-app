<script lang="ts">
    // Admin Announcements Logic
    let displayType = $state('banner');
</script>

<div class="flex flex-col h-full">
    <!-- Header Section -->
    <header class="flex-shrink-0 px-1 pt-2 pb-6">
        <!-- Breadcrumbs -->
        <div class="flex flex-wrap gap-2 mb-2">
            <a class="text-slate-500 dark:text-[#9db9ad] text-sm font-medium hover:text-slate-900 dark:hover:text-white transition-colors" href="/admin">Admin</a>
            <span class="text-slate-500 dark:text-[#9db9ad] text-sm font-medium">/</span>
            <span class="text-slate-900 dark:text-white text-sm font-medium">Announcements</span>
        </div>
        <!-- Headline -->
        <h1 class="text-slate-900 dark:text-white tracking-tight text-3xl font-bold leading-tight">Platform Announcements</h1>
    </header>

    <!-- Scrollable Content Area -->
    <div class="flex flex-1 overflow-hidden gap-6 flex-col lg:flex-row pb-6">
        <!-- Left Column: List Management (60%) -->
        <div class="flex flex-col flex-1 lg:flex-[3] min-w-0 bg-white dark:bg-[#1c2a23]/30 rounded-xl border border-slate-200 dark:border-[#283932] overflow-hidden shadow-sm">
            <!-- Search & Filter Bar -->
            <div class="p-4 border-b border-slate-200 dark:border-[#283932] flex flex-col gap-4 bg-slate-50 dark:bg-transparent">
                <div class="flex w-full items-stretch rounded-lg h-10 bg-white dark:bg-[#283932] border border-slate-200 dark:border-transparent">
                    <div class="text-slate-400 dark:text-[#9db9ad] flex items-center justify-center pl-3 pr-2">
                        <span class="material-symbols-outlined text-[20px]">search</span>
                    </div>
                    <input class="flex w-full bg-transparent border-none text-slate-900 dark:text-white focus:outline-0 focus:ring-0 placeholder:text-slate-400 dark:placeholder-[#9db9ad] text-sm" placeholder="Search announcements..."/>
                </div>
                <div class="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
                    <button class="flex h-7 shrink-0 items-center gap-x-2 rounded-full bg-primary/10 border border-primary/30 pl-3 pr-3 hover:bg-primary/20 transition">
                        <span class="text-primary text-xs font-medium">All Status</span>
                    </button>
                    <button class="flex h-7 shrink-0 items-center gap-x-2 rounded-full bg-white dark:bg-[#283932] border border-slate-200 dark:border-transparent pl-3 pr-3 hover:bg-slate-50 dark:hover:bg-[#3e5248] transition">
                        <span class="text-slate-500 dark:text-[#9db9ad] text-xs font-medium">Live</span>
                    </button>
                    <button class="flex h-7 shrink-0 items-center gap-x-2 rounded-full bg-white dark:bg-[#283932] border border-slate-200 dark:border-transparent pl-3 pr-3 hover:bg-slate-50 dark:hover:bg-[#3e5248] transition">
                        <span class="text-slate-500 dark:text-[#9db9ad] text-xs font-medium">Draft</span>
                    </button>
                    <button class="flex h-7 shrink-0 items-center gap-x-2 rounded-full bg-white dark:bg-[#283932] border border-slate-200 dark:border-transparent pl-3 pr-3 hover:bg-slate-50 dark:hover:bg-[#3e5248] transition">
                        <span class="text-slate-500 dark:text-[#9db9ad] text-xs font-medium">Expired</span>
                    </button>
                </div>
            </div>
            <!-- List Items -->
            <div class="overflow-y-auto flex-1 p-2 space-y-2">
                <!-- Item 1: Active -->
                <div class="group flex items-center justify-between p-4 rounded-lg bg-white dark:bg-[#1c2a23] border border-transparent hover:border-slate-200 dark:hover:border-[#283932] hover:bg-slate-50 dark:hover:bg-[#213029] transition cursor-pointer">
                    <div class="flex items-start gap-4">
                        <div class="bg-primary/10 p-2 rounded-lg text-primary shrink-0">
                            <span class="material-symbols-outlined">campaign</span>
                        </div>
                        <div>
                            <h3 class="text-slate-900 dark:text-white font-medium text-base mb-1">Scheduled Maintenance: API V2 Migration</h3>
                            <div class="flex items-center gap-3 text-xs text-slate-500 dark:text-[#9db9ad]">
                                <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">calendar_today</span> May 15, 2024</span>
                                <span class="w-1 h-1 rounded-full bg-slate-300 dark:bg-gray-600"></span>
                                <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">group</span> All Tenants</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-col items-end gap-2">
                        <span class="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                            Live
                        </span>
                        <span class="material-symbols-outlined text-slate-400 dark:text-gray-500 hover:text-slate-600 dark:hover:text-white text-[20px]">more_vert</span>
                    </div>
                </div>
                <!-- Item 2: Draft -->
                <div class="group flex items-center justify-between p-4 rounded-lg bg-white dark:bg-[#1c2a23] border border-transparent hover:border-slate-200 dark:hover:border-[#283932] hover:bg-slate-50 dark:hover:bg-[#213029] transition cursor-pointer">
                    <div class="flex items-start gap-4">
                        <div class="bg-slate-100 dark:bg-gray-700/30 p-2 rounded-lg text-slate-500 dark:text-gray-400 shrink-0">
                            <span class="material-symbols-outlined">call_to_action</span>
                        </div>
                        <div>
                            <h3 class="text-slate-900 dark:text-white font-medium text-base mb-1">New Feature: AI Analytics Dashboard</h3>
                            <div class="flex items-center gap-3 text-xs text-slate-500 dark:text-[#9db9ad]">
                                <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">edit_calendar</span> Draft</span>
                                <span class="w-1 h-1 rounded-full bg-slate-300 dark:bg-gray-600"></span>
                                <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">diamond</span> Pro Tier</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-col items-end gap-2">
                        <span class="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-gray-700/50 px-2 py-1 text-xs font-medium text-slate-600 dark:text-gray-300">
                            Draft
                        </span>
                        <span class="material-symbols-outlined text-slate-400 dark:text-gray-500 hover:text-slate-600 dark:hover:text-white text-[20px]">more_vert</span>
                    </div>
                </div>
                <!-- Item 3: Scheduled -->
                <div class="group flex items-center justify-between p-4 rounded-lg bg-white dark:bg-[#1c2a23] border border-transparent hover:border-slate-200 dark:hover:border-[#283932] hover:bg-slate-50 dark:hover:bg-[#213029] transition cursor-pointer">
                    <div class="flex items-start gap-4">
                        <div class="bg-blue-50 dark:bg-blue-500/10 p-2 rounded-lg text-blue-600 dark:text-blue-400 shrink-0">
                            <span class="material-symbols-outlined">notifications_active</span>
                        </div>
                        <div>
                            <h3 class="text-slate-900 dark:text-white font-medium text-base mb-1">Q3 Platform Update Rollout</h3>
                            <div class="flex items-center gap-3 text-xs text-slate-500 dark:text-[#9db9ad]">
                                <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">schedule</span> Jul 01, 2024</span>
                                <span class="w-1 h-1 rounded-full bg-slate-300 dark:bg-gray-600"></span>
                                <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">group</span> All Tenants</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-col items-end gap-2">
                        <span class="inline-flex items-center gap-1 rounded-full bg-blue-100 dark:bg-blue-900/30 px-2 py-1 text-xs font-medium text-blue-700 dark:text-blue-400">
                            Scheduled
                        </span>
                        <span class="material-symbols-outlined text-slate-400 dark:text-gray-500 hover:text-slate-600 dark:hover:text-white text-[20px]">more_vert</span>
                    </div>
                </div>
                <!-- Item 4: Expired -->
                <div class="group flex items-center justify-between p-4 rounded-lg bg-white dark:bg-[#1c2a23] border border-transparent hover:border-slate-200 dark:hover:border-[#283932] hover:bg-slate-50 dark:hover:bg-[#213029] transition cursor-pointer opacity-60 hover:opacity-100">
                    <div class="flex items-start gap-4">
                        <div class="bg-slate-100 dark:bg-gray-800 p-2 rounded-lg text-slate-500 dark:text-gray-500 shrink-0">
                            <span class="material-symbols-outlined">warning</span>
                        </div>
                        <div>
                            <h3 class="text-slate-900 dark:text-white font-medium text-base mb-1">Emergency Downtime (Resolved)</h3>
                            <div class="flex items-center gap-3 text-xs text-slate-500 dark:text-[#9db9ad]">
                                <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">history</span> Apr 02, 2024</span>
                                <span class="w-1 h-1 rounded-full bg-slate-300 dark:bg-gray-600"></span>
                                <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">group</span> All Tenants</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-col items-end gap-2">
                        <span class="inline-flex items-center gap-1 rounded-full bg-slate-200 dark:bg-[#283932] px-2 py-1 text-xs font-medium text-slate-600 dark:text-gray-400">
                            Expired
                        </span>
                        <span class="material-symbols-outlined text-slate-400 dark:text-gray-500 hover:text-slate-600 dark:hover:text-white text-[20px]">more_vert</span>
                    </div>
                </div>
            </div>
            <!-- Pagination (Simple) -->
            <div class="p-3 border-t border-slate-200 dark:border-[#283932] flex justify-between items-center text-xs text-slate-500 dark:text-[#9db9ad]">
                <span>Showing 1-4 of 24</span>
                <div class="flex gap-2">
                    <button class="px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-[#283932] disabled:opacity-50" disabled>Previous</button>
                    <button class="px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-[#283932] text-slate-900 dark:text-white">Next</button>
                </div>
            </div>
        </div>

        <!-- Right Column: Compose Panel (40%) -->
        <div class="flex flex-col flex-1 lg:flex-[2] bg-white dark:bg-[#1c2a23] rounded-xl border border-slate-200 dark:border-[#283932] min-w-[350px] shadow-sm">
            <div class="flex items-center justify-between p-4 border-b border-slate-200 dark:border-[#283932]">
                <h2 class="text-slate-900 dark:text-white font-semibold text-lg">Compose</h2>
                <div class="flex bg-slate-100 dark:bg-[#283932] rounded-lg p-1">
                    <button class="px-3 py-1 rounded-md bg-white dark:bg-background-dark shadow-sm text-slate-900 dark:text-white text-xs font-medium">Edit</button>
                    <button class="px-3 py-1 rounded-md text-slate-500 dark:text-[#9db9ad] hover:text-slate-900 dark:hover:text-white text-xs font-medium">Preview</button>
                </div>
            </div>
            <div class="flex-1 overflow-y-auto p-5 space-y-6">
                <!-- Title Field -->
                <div class="space-y-2">
                    <label class="text-sm font-medium text-slate-500 dark:text-[#9db9ad]">Announcement Title</label>
                    <input class="w-full bg-slate-50 dark:bg-[#283932] border-none rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder-gray-500 focus:ring-1 focus:ring-primary py-2.5 px-3 text-sm" placeholder="e.g. Scheduled Maintenance" type="text"/>
                </div>
                <!-- Display Type -->
                <div class="space-y-2">
                    <label class="text-sm font-medium text-slate-500 dark:text-[#9db9ad]">Display Type</label>
                    <div class="grid grid-cols-3 gap-3">
                        <label class="cursor-pointer relative">
                            <input checked bind:group={displayType} value="banner" class="peer sr-only" name="displayType" type="radio"/>
                            <div class="flex flex-col items-center justify-center gap-2 p-3 rounded-lg border border-slate-200 dark:border-[#283932] bg-slate-50 dark:bg-[#1a2520] hover:bg-slate-100 dark:hover:bg-[#213029] peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                                <span class="material-symbols-outlined text-slate-400 dark:text-gray-400 peer-checked:text-primary">call_to_action</span>
                                <span class="text-xs text-slate-600 dark:text-gray-300 peer-checked:text-primary font-medium">Banner</span>
                            </div>
                        </label>
                        <label class="cursor-pointer relative">
                            <input bind:group={displayType} value="modal" class="peer sr-only" name="displayType" type="radio"/>
                            <div class="flex flex-col items-center justify-center gap-2 p-3 rounded-lg border border-slate-200 dark:border-[#283932] bg-slate-50 dark:bg-[#1a2520] hover:bg-slate-100 dark:hover:bg-[#213029] peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                                <span class="material-symbols-outlined text-slate-400 dark:text-gray-400 peer-checked:text-primary">branding_watermark</span>
                                <span class="text-xs text-slate-600 dark:text-gray-300 peer-checked:text-primary font-medium">Modal</span>
                            </div>
                        </label>
                        <label class="cursor-pointer relative">
                            <input bind:group={displayType} value="inapp" class="peer sr-only" name="displayType" type="radio"/>
                            <div class="flex flex-col items-center justify-center gap-2 p-3 rounded-lg border border-slate-200 dark:border-[#283932] bg-slate-50 dark:bg-[#1a2520] hover:bg-slate-100 dark:hover:bg-[#213029] peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                                <span class="material-symbols-outlined text-slate-400 dark:text-gray-400 peer-checked:text-primary">notifications</span>
                                <span class="text-xs text-slate-600 dark:text-gray-300 peer-checked:text-primary font-medium">In-App</span>
                            </div>
                        </label>
                    </div>
                </div>
                <!-- Targeting -->
                <div class="space-y-2">
                    <label class="text-sm font-medium text-slate-500 dark:text-[#9db9ad]">Target Audience</label>
                    <div class="relative">
                        <select class="w-full bg-slate-50 dark:bg-[#283932] border-none rounded-lg text-slate-900 dark:text-white focus:ring-1 focus:ring-primary py-2.5 px-3 text-sm appearance-none cursor-pointer">
                            <option>All Tenants</option>
                            <option>Specific Tiers (Pro, Ent)</option>
                            <option>Select Tenant IDs</option>
                        </select>
                        <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-[#9db9ad]">
                            <span class="material-symbols-outlined text-[20px]">expand_more</span>
                        </div>
                    </div>
                </div>
                <!-- Schedule -->
                <div class="grid grid-cols-2 gap-4">
                    <div class="space-y-2">
                        <label class="text-sm font-medium text-slate-500 dark:text-[#9db9ad]">Start Date</label>
                        <input class="w-full bg-slate-50 dark:bg-[#283932] border-none rounded-lg text-slate-900 dark:text-white/70 focus:ring-1 focus:ring-primary py-2.5 px-3 text-sm [color-scheme:light] dark:[color-scheme:dark]" type="date"/>
                    </div>
                    <div class="space-y-2">
                        <label class="text-sm font-medium text-slate-500 dark:text-[#9db9ad]">End Date</label>
                        <input class="w-full bg-slate-50 dark:bg-[#283932] border-none rounded-lg text-slate-900 dark:text-white/70 focus:ring-1 focus:ring-primary py-2.5 px-3 text-sm [color-scheme:light] dark:[color-scheme:dark]" type="date"/>
                    </div>
                </div>
                <!-- Body / Rich Text -->
                <div class="space-y-2 flex-1 flex flex-col">
                    <label class="text-sm font-medium text-slate-500 dark:text-[#9db9ad]">Message Body</label>
                    <div class="w-full bg-slate-50 dark:bg-[#283932] rounded-lg overflow-hidden flex flex-col h-48 border border-transparent focus-within:ring-1 focus-within:ring-primary">
                        <!-- Fake Toolbar -->
                        <div class="bg-slate-100 dark:bg-[#213029] p-2 flex gap-1 border-b border-slate-200 dark:border-[#283932]">
                            <button class="p-1 rounded hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition"><span class="material-symbols-outlined text-[18px]">format_bold</span></button>
                            <button class="p-1 rounded hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition"><span class="material-symbols-outlined text-[18px]">format_italic</span></button>
                            <button class="p-1 rounded hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition"><span class="material-symbols-outlined text-[18px]">format_underlined</span></button>
                            <div class="w-px h-5 bg-slate-300 dark:bg-gray-600 mx-1 self-center"></div>
                            <button class="p-1 rounded hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition"><span class="material-symbols-outlined text-[18px]">format_list_bulleted</span></button>
                            <button class="p-1 rounded hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition"><span class="material-symbols-outlined text-[18px]">link</span></button>
                        </div>
                        <textarea class="w-full flex-1 bg-transparent border-none text-slate-900 dark:text-white p-3 text-sm focus:outline-none resize-none" placeholder="Write your announcement content here..."></textarea>
                    </div>
                </div>
            </div>
            <!-- Actions -->
            <div class="p-4 border-t border-slate-200 dark:border-[#283932] flex gap-3 justify-end bg-slate-50 dark:bg-surface-dark rounded-b-xl">
                <button class="px-4 py-2 rounded-lg text-slate-500 dark:text-[#9db9ad] text-sm font-medium hover:text-slate-900 dark:hover:text-white transition">Save Draft</button>
                <button class="px-6 py-2 rounded-lg bg-primary hover:bg-[#0eb870] text-white dark:text-background-dark text-sm font-bold shadow-lg shadow-primary/20 transition-all flex items-center gap-2">
                    <span>Publish</span>
                    <span class="material-symbols-outlined text-[18px]">send</span>
                </button>
            </div>
        </div>
    </div>
</div>
