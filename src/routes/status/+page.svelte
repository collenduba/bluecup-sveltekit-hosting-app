<script>
	// Status Page Logic
</script>

<div class="bg-background-light dark:bg-background-dark text-[#111814] dark:text-white font-display overflow-x-hidden min-h-screen flex flex-col">
    <div class="layout-container flex h-full grow flex-col">
    <!-- Top Navigation -->
    <header class="w-full border-b border-solid border-b-border-dark bg-background-dark sticky top-0 z-50">
    <div class="max-w-[960px] mx-auto px-4 sm:px-10 py-3 flex items-center justify-between whitespace-nowrap">
    <div class="flex items-center gap-3 text-white">
    <div class="size-8 flex items-center justify-center bg-primary/20 rounded-lg text-primary">
    <span class="material-symbols-outlined text-2xl">monitoring</span>
    </div>
    <h2 class="text-white text-lg font-bold leading-tight tracking-[-0.015em]">System Status</h2>
    </div>
    <div class="hidden md:flex flex-1 justify-end gap-8">
    <div class="flex items-center gap-6">
    <a class="text-white hover:text-primary transition-colors text-sm font-medium leading-normal" href="#">Current Status</a>
    <a class="text-gray-400 hover:text-white transition-colors text-sm font-medium leading-normal" href="#">History</a>
    <a class="text-gray-400 hover:text-white transition-colors text-sm font-medium leading-normal" href="#">Maintenance</a>
    </div>
    <button class="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary hover:bg-[#0fdc63] transition-colors text-[#111814] text-sm font-bold leading-normal tracking-[0.015em]">
    <span class="mr-2 material-symbols-outlined text-lg">notifications</span>
    <span class="truncate">Subscribe</span>
    </button>
    </div>
    <!-- Mobile Menu Icon -->
    <button class="md:hidden text-white">
    <span class="material-symbols-outlined">menu</span>
    </button>
    </div>
    </header>
    <main class="flex-1 w-full flex justify-center py-8">
    <div class="layout-content-container flex flex-col w-full max-w-[960px] px-4 sm:px-10 gap-10">
    <!-- Hero Section -->
    <div class="flex flex-col items-center justify-center gap-6 py-10 bg-gradient-to-b from-surface-dark/50 to-transparent rounded-2xl border border-border-dark/50 relative overflow-hidden">
    <!-- Background Glow -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
    <div class="z-10 bg-primary/20 p-4 rounded-full animate-pulse">
    <span class="material-symbols-outlined text-6xl text-primary">check_circle</span>
    </div>
    <div class="z-10 flex flex-col gap-2 text-center items-center max-w-[600px]">
    <h1 class="text-white text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em]">
                                All Systems Operational
                            </h1>
    <p class="text-gray-400 text-sm sm:text-base font-normal leading-normal">
                                Everything is running smoothly. Our systems are performing within normal parameters.
                            </p>
    <p class="text-primary text-xs font-bold uppercase tracking-widest mt-2">
                                Last updated: Just now
                            </p>
    </div>
    </div>
    <!-- Core Services Status -->
    <div class="flex flex-col gap-4">
    <h2 class="text-white tracking-light text-[22px] font-bold leading-tight">Core Services</h2>
    <div class="flex flex-col gap-3">
    <!-- Service Item: API -->
    <div class="group flex flex-col md:flex-row md:items-center justify-between p-5 rounded-xl bg-surface-dark border border-border-dark hover:border-primary/50 transition-colors gap-4">
    <div class="flex flex-col gap-1 min-w-[150px]">
    <span class="text-white text-lg font-bold">API</span>
    <span class="text-primary text-sm font-medium flex items-center gap-1">
    <span class="material-symbols-outlined text-sm">check_circle</span>
                                        Operational
                                    </span>
    </div>
    <!-- Uptime Visualization (Desktop) -->
    <div aria-label="90 day uptime visualization" class="hidden sm:flex flex-1 items-end h-8 gap-[2px] opacity-80">
    <!-- Generating bars via loop simulation in HTML -->
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-90" title="99.9% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-80" title="99.8% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-50" title="Maintenance Window"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100" title="100% Uptime"></div>
    </div>
    <div class="text-gray-400 text-sm font-medium whitespace-nowrap md:text-right">99.99% uptime</div>
    </div>
    <!-- Service Item: Dashboard -->
    <div class="group flex flex-col md:flex-row md:items-center justify-between p-5 rounded-xl bg-surface-dark border border-border-dark hover:border-primary/50 transition-colors gap-4">
    <div class="flex flex-col gap-1 min-w-[150px]">
    <span class="text-white text-lg font-bold">Dashboard</span>
    <span class="text-primary text-sm font-medium flex items-center gap-1">
    <span class="material-symbols-outlined text-sm">check_circle</span>
                                        Operational
                                    </span>
    </div>
    <div aria-label="90 day uptime visualization" class="hidden sm:flex flex-1 items-end h-8 gap-[2px] opacity-80">
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    </div>
    <div class="text-gray-400 text-sm font-medium whitespace-nowrap md:text-right">99.95% uptime</div>
    </div>
    <!-- Service Item: Webhooks -->
    <div class="group flex flex-col md:flex-row md:items-center justify-between p-5 rounded-xl bg-surface-dark border border-border-dark hover:border-primary/50 transition-colors gap-4">
    <div class="flex flex-col gap-1 min-w-[150px]">
    <span class="text-white text-lg font-bold">Webhooks</span>
    <span class="text-primary text-sm font-medium flex items-center gap-1">
    <span class="material-symbols-outlined text-sm">check_circle</span>
                                        Operational
                                    </span>
    </div>
    <div aria-label="90 day uptime visualization" class="hidden sm:flex flex-1 items-end h-8 gap-[2px] opacity-80">
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    <div class="w-1 h-full bg-primary rounded-sm opacity-100"></div>
    </div>
    <div class="text-gray-400 text-sm font-medium whitespace-nowrap md:text-right">99.99% uptime</div>
    </div>
    </div>
    </div>
    <!-- System Metrics -->
    <div class="flex flex-col gap-4">
    <h2 class="text-white tracking-light text-[22px] font-bold leading-tight">System Metrics</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <!-- Card 1: Response Time -->
    <div class="flex flex-col gap-4 rounded-xl p-6 bg-surface-dark border border-border-dark">
    <div class="flex justify-between items-start">
    <div class="flex flex-col gap-1">
    <p class="text-gray-400 text-sm font-medium leading-normal">Avg. Response Time</p>
    <p class="text-white tracking-light text-3xl font-bold leading-tight">45ms</p>
    </div>
    <div class="flex items-center gap-1 text-primary bg-primary/10 px-2 py-1 rounded text-xs font-bold">
    <span class="material-symbols-outlined text-sm">arrow_downward</span>
                                        -12ms
                                    </div>
    </div>
    <!-- Mock Chart -->
    <div aria-label="Response time chart" class="h-24 w-full flex items-end gap-1 overflow-hidden">
    <div class="w-full bg-gradient-to-t from-primary/20 to-transparent relative h-full rounded-md border-b border-primary/50 overflow-hidden">
    <!-- SVG Line approximation -->
    <svg class="w-full h-full absolute bottom-0" preserveAspectRatio="none" viewBox="0 0 100 20">
    <path d="M0,15 Q10,18 20,12 T40,14 T60,8 T80,12 T100,5 L100,20 L0,20 Z" fill="#13ec6d" fill-opacity="0.2"></path>
    <path d="M0,15 Q10,18 20,12 T40,14 T60,8 T80,12 T100,5" fill="none" stroke="#13ec6d" stroke-width="0.5"></path>
    </svg>
    </div>
    </div>
    </div>
    <!-- Card 2: Error Rate -->
    <div class="flex flex-col gap-4 rounded-xl p-6 bg-surface-dark border border-border-dark">
    <div class="flex justify-between items-start">
    <div class="flex flex-col gap-1">
    <p class="text-gray-400 text-sm font-medium leading-normal">Global Error Rate</p>
    <p class="text-white tracking-light text-3xl font-bold leading-tight">0.01%</p>
    </div>
    <div class="flex items-center gap-1 text-primary bg-primary/10 px-2 py-1 rounded text-xs font-bold">
    <span class="material-symbols-outlined text-sm">check</span>
                                        Stable
                                    </div>
    </div>
    <!-- Mock Chart -->
    <div aria-label="Error rate chart" class="h-24 w-full flex items-end gap-1 overflow-hidden">
    <div class="w-full bg-gradient-to-t from-primary/20 to-transparent relative h-full rounded-md border-b border-primary/50 overflow-hidden">
    <!-- SVG Line approximation -->
    <svg class="w-full h-full absolute bottom-0" preserveAspectRatio="none" viewBox="0 0 100 20">
    <path d="M0,19 L10,19 L20,18 L30,19 L40,16 L50,19 L60,19 L70,18 L80,19 L100,18 L100,20 L0,20 Z" fill="#13ec6d" fill-opacity="0.2"></path>
    <path d="M0,19 L10,19 L20,18 L30,19 L40,16 L50,19 L60,19 L70,18 L80,19 L100,18" fill="none" stroke="#13ec6d" stroke-width="0.5"></path>
    </svg>
    </div>
    </div>
    </div>
    </div>
    </div>
    <!-- Scheduled Maintenance -->
    <div class="flex flex-col gap-4">
    <h2 class="text-white tracking-light text-[22px] font-bold leading-tight">Scheduled Maintenance</h2>
    <div class="bg-surface-dark border border-border-dark rounded-xl p-6 flex flex-col sm:flex-row gap-6">
    <div class="flex flex-col items-center sm:items-start min-w-[120px] text-center sm:text-left border-b sm:border-b-0 sm:border-r border-border-dark pb-4 sm:pb-0 sm:pr-6">
    <span class="text-primary text-sm font-bold uppercase tracking-wider">Oct 24</span>
    <span class="text-white text-2xl font-bold">02:00</span>
    <span class="text-gray-500 text-xs mt-1">UTC Time</span>
    </div>
    <div class="flex flex-col gap-2">
    <div class="flex items-center gap-3">
    <h3 class="text-white text-lg font-bold">Database Engine Upgrade</h3>
    <span class="bg-amber-500/20 text-amber-500 text-xs px-2 py-0.5 rounded font-bold border border-amber-500/30">Upcoming</span>
    </div>
    <p class="text-gray-400 text-sm leading-relaxed max-w-2xl">
                                    We will be performing a scheduled upgrade to our primary database clusters to improve performance and security. Expected downtime is approximately 15 minutes.
                                </p>
    <div class="flex items-center gap-2 mt-2 text-xs text-gray-500">
    <span class="material-symbols-outlined text-sm">dns</span>
    <span>Impacts: Database, API</span>
    </div>
    </div>
    </div>
    </div>
    </div>
    </main>
    <!-- Footer -->
    <footer class="w-full py-8 mt-10 border-t border-border-dark bg-[#0f1512]">
    <div class="max-w-[960px] mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-4">
    <div class="text-gray-500 text-sm">
                        © 2023 SystemStatus Inc. All rights reserved.
                    </div>
    <div class="flex items-center gap-6">
    <a class="text-gray-500 hover:text-white transition-colors text-sm" href="#">Support</a>
    <a class="text-gray-500 hover:text-white transition-colors text-sm" href="#">Privacy</a>
    <a class="text-gray-500 hover:text-white transition-colors text-sm" href="#">Terms</a>
    </div>
    </div>
    </footer>
    </div>
    </div>
