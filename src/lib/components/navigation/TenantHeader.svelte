<script lang="ts">
    import { page } from '$app/state';
    import Bell from '@lucide/svelte/icons/bell';
    import HelpCircle from '@lucide/svelte/icons/help-circle';
    import Search from '@lucide/svelte/icons/search';
    import { onMount } from 'svelte';
    import { sidebarState } from '$lib/primitives/utils/sidebarState.svelte';

    let { scrollContainer }: { scrollContainer?: HTMLElement } = $props();

    const pageTitle = $derived.by(() => {
        const path = page.url.pathname;
        const parts = path.split('/').filter(Boolean);
        if (parts.length === 0) return 'Workspace';
        const lastPart = parts[parts.length - 1];
        return lastPart
            .replace(/[-_]/g, ' ')
            .replace(/\b\w/g, (l) => l.toUpperCase());
    });

    let isVisible = $state(true);
    let lastScrollY = 0;

    function handleScroll(e: Event) {
        const target = e.target as HTMLElement;
        const currentScrollY = target.scrollTop;
        
        if (currentScrollY > lastScrollY && currentScrollY > 50) {
            isVisible = false;
        } else {
            isVisible = true;
        }
        
        lastScrollY = currentScrollY;
    }

    function handleMouseMove(e: MouseEvent) {
        if (e.clientY < 64) {
            isVisible = true;
        }
    }

    onMount(() => {
        if (typeof window !== 'undefined') {
            window.addEventListener('mousemove', handleMouseMove);
            return () => window.removeEventListener('mousemove', handleMouseMove);
        }
    });

    $effect(() => {
        if (scrollContainer) {
            scrollContainer.addEventListener('scroll', handleScroll);
            return () => scrollContainer?.removeEventListener('scroll', handleScroll);
        }
    });
</script>

<header
    class="h-16 flex items-center justify-between px-8 bg-glass-surface-md/90 dark:bg-glass-surface-md-dark/90 backdrop-blur-md border-b border-glass-border-light dark:border-glass-border-dark sticky top-0 z-50 transition-all duration-300 ease-in-out shadow-glass-sm"
    style="transform: translateY({isVisible ? '0' : '-100%'})"
>
    <div class="flex items-center gap-8">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">
            {pageTitle}
        </h2>
    </div>
    <div class="flex items-center gap-4">
        <div class="relative w-64 hidden md:block">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-4" />
            <input
                class="w-full bg-glass-surface-xs dark:bg-glass-surface-xs-dark border border-glass-border-light dark:border-glass-border-dark rounded-lg py-1.5 pl-9 pr-4 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary-500 text-slate-900 dark:text-white placeholder:text-slate-500 transition-all duration-200 hover:border-glass-border-strong"
                placeholder="Universal search..."
                type="text"
            />
        </div>
        <div class="flex items-center gap-2">
            <button class="p-2 text-slate-500 dark:text-slate-400 hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark rounded-lg transition-all duration-200 hover:shadow-glass-xs">
                <Bell class="size-5" />
            </button>
            <button class="p-2 text-slate-500 dark:text-slate-400 hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark rounded-lg transition-all duration-200 hover:shadow-glass-xs">
                <HelpCircle class="size-5" />
            </button>
        </div>
    </div>
</header>
