<script lang="ts">
  // Logic for SSO
</script>

<div class="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-900 animate-fade-in-out">
    <div class="max-w-7xl mx-auto px-8 py-10">
        <!-- Breadcrumbs -->
        <div class="flex items-center gap-2 mb-6">
            <a class="text-slate-500 text-sm font-medium hover:text-primary transition-colors" href="/settings">Identity Management</a>
            <span class="text-slate-400 text-sm">/</span>
            <span class="text-slate-900 dark:text-white text-sm font-medium">SSO Configuration</span>
        </div>

        <!-- Page Heading -->
        <div class="flex flex-wrap justify-between items-end gap-4 mb-10">
            <div class="flex flex-col gap-2">
                <h2 class="text-slate-900 dark:text-white text-4xl font-black tracking-tight">SAML Configuration</h2>
                <p class="text-slate-500 dark:text-slate-400 text-lg">Step 2 of 3: Configure your Service Provider and Identity Provider metadata.</p>
            </div>
            <button class="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-sm font-bold rounded-lg transition-all border border-slate-200 dark:border-slate-700">
                <span class="material-symbols-outlined text-sm">help</span>
                <span>View Documentation</span>
            </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <!-- Progress Sidebar (Timeline) -->
            <div class="lg:col-span-3">
                <div class="flex flex-col">
                    <!-- Step 1 -->
                    <div class="flex gap-4">
                        <div class="flex flex-col items-center">
                            <div class="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white dark:text-background-dark">
                                <span class="material-symbols-outlined text-sm font-bold">check</span>
                            </div>
                            <div class="w-0.5 h-12 bg-primary/30"></div>
                        </div>
                        <div class="pt-1">
                            <p class="text-slate-900 dark:text-white text-sm font-bold">IdP Selection</p>
                            <p class="text-slate-500 text-xs">Completed (Okta)</p>
                        </div>
                    </div>
                    <!-- Step 2 -->
                    <div class="flex gap-4">
                        <div class="flex flex-col items-center">
                            <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 border-primary bg-white dark:bg-slate-900 text-primary shadow-sm">
                                <span class="text-xs font-bold">02</span>
                            </div>
                            <div class="w-0.5 h-12 bg-slate-200 dark:bg-slate-800"></div>
                        </div>
                        <div class="pt-1">
                            <p class="text-primary text-sm font-bold">SAML Settings</p>
                            <p class="text-slate-400 text-xs font-medium uppercase tracking-wide">In Progress</p>
                        </div>
                    </div>
                    <!-- Step 3 -->
                    <div class="flex gap-4">
                        <div class="flex flex-col items-center">
                            <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-600">
                                <span class="text-xs font-bold">03</span>
                            </div>
                        </div>
                        <div class="pt-1 text-slate-400 dark:text-slate-600">
                            <p class="text-sm font-bold">Attribute Mapping</p>
                            <p class="text-xs">Upcoming</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Configuration Form -->
            <div class="lg:col-span-6 space-y-6">
                <div class="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xl dark:shadow-none">
                    <div class="flex justify-between items-center mb-6">
                        <h3 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <span class="material-symbols-outlined text-primary">dns</span>
                            Connection Parameters
                        </h3>
                        <button class="text-xs font-bold text-primary hover:underline flex items-center gap-1 transition-all">
                            <span class="material-symbols-outlined text-xs">upload_file</span>
                            Import Metadata XML
                        </button>
                    </div>
                    <form class="space-y-5" onsubmit={(e) => e.preventDefault()}>
                        <div class="space-y-2">
                            <label class="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                                Identity Provider Entity ID
                                <span class="material-symbols-outlined text-xs text-slate-400" title="The unique identifier for your Identity Provider (e.g. Okta)">info</span>
                            </label>
                            <input class="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600" placeholder="http://www.okta.com/exk1..." type="text"/>
                        </div>
                        <div class="space-y-2">
                            <label class="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                                Single Sign-On URL (SSO)
                                <span class="material-symbols-outlined text-xs text-slate-400">info</span>
                            </label>
                            <input class="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600" placeholder="https://dev-8432.okta.com/app/sso/saml2/..." type="url"/>
                        </div>
                        <div class="space-y-2 pt-2">
                            <label class="text-sm font-medium text-slate-700 dark:text-slate-300">X.509 Public Certificate</label>
                            <div class="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center bg-slate-50/50 dark:bg-slate-950/50 hover:bg-slate-100 dark:hover:bg-slate-900/50 transition-colors cursor-pointer group">
                                <div class="bg-white dark:bg-slate-800 rounded-full p-3 mb-3 group-hover:bg-primary/10 dark:group-hover:bg-primary/20 transition-colors shadow-sm">
                                    <span class="material-symbols-outlined text-slate-400 group-hover:text-primary">upload</span>
                                </div>
                                <p class="text-sm font-medium text-slate-900 dark:text-white">Click to upload or drag & drop</p>
                                <p class="text-xs text-slate-500 mt-1">Accepts .cer, .pem, .crt (max 2MB)</p>
                            </div>
                            <div class="flex justify-between items-center px-1">
                                <p class="text-[10px] text-slate-400 uppercase tracking-widest font-bold">OR</p>
                                <button class="text-xs text-primary hover:underline font-medium" type="button">Paste certificate text manually</button>
                            </div>
                        </div>
                    </form>
                </div>
                <div class="flex items-center justify-between pt-4">
                    <button class="px-6 py-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center gap-2">
                        <span class="material-symbols-outlined text-sm">arrow_back</span>
                        Back
                    </button>
                    <button class="px-8 py-2.5 bg-primary text-white dark:text-background-dark rounded-lg text-sm font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20 flex items-center gap-2">
                        Save & Continue
                        <span class="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                </div>
            </div>

            <!-- Status Sidebar Card -->
            <div class="lg:col-span-3">
                <div class="sticky top-10 space-y-4">
                    <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-lg">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="size-2 rounded-full bg-amber-500 animate-pulse"></div>
                            <h4 class="text-sm font-bold text-slate-900 dark:text-white">Configuration Health</h4>
                        </div>
                        <div class="space-y-4">
                            <div>
                                <p class="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2">Current Status</p>
                                <div class="flex items-center justify-between bg-slate-50 dark:bg-slate-950 px-3 py-2 rounded border border-slate-200 dark:border-slate-800">
                                    <span class="text-xs text-amber-500 font-bold">Incomplete</span>
                                    <span class="material-symbols-outlined text-amber-500 text-sm">warning</span>
                                </div>
                            </div>
                            <div class="space-y-2">
                                <p class="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Required Items</p>
                                <ul class="space-y-2">
                                    <li class="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                        <span class="material-symbols-outlined text-primary text-[16px] active-step-icon">check_circle</span>
                                        Provider Selected (Okta)
                                    </li>
                                    <li class="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-300">
                                        <span class="material-symbols-outlined text-slate-300 dark:text-slate-700 text-[16px]">circle</span>
                                        Entity ID & SSO URL
                                    </li>
                                    <li class="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-300">
                                        <span class="material-symbols-outlined text-slate-300 dark:text-slate-700 text-[16px]">circle</span>
                                        X.509 Certificate
                                    </li>
                                </ul>
                            </div>
                            <div class="pt-4 border-t border-slate-200 dark:border-slate-800">
                                <button class="w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold rounded transition-all">
                                    Validate Current Settings
                                </button>
                            </div>
                        </div>
                    </div>
                    <div class="bg-primary/5 border border-primary/20 rounded-xl p-5">
                        <div class="flex items-start gap-3">
                            <span class="material-symbols-outlined text-primary text-lg">verified_user</span>
                            <div>
                                <p class="text-xs font-bold text-slate-900 dark:text-white mb-1">Security Recommendation</p>
                                <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                                    For production environments, ensure your certificate has at least 2048-bit encryption and is valid for at least 12 months.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="w-full bg-slate-100 dark:bg-slate-900 aspect-video rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden relative" data-alt="Security shield abstract pattern background">
                        <div class="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
                        <div class="absolute inset-0 flex items-center justify-center">
                            <span class="material-symbols-outlined text-4xl text-slate-300 dark:text-slate-700">shield</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
