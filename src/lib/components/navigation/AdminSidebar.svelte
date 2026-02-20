<script lang="ts">
    import { page } from '$app/stores';
    import { authClient } from '$lib/auth/api/auth-client';
    import { goto } from '$app/navigation';
    import { sidebarState } from '$lib/primitives/utils/sidebarState.svelte';

    import ShieldCheck from '@lucide/svelte/icons/shield-check';
    import Building2 from '@lucide/svelte/icons/building-2';
    import Users from '@lucide/svelte/icons/users';
    import Settings from '@lucide/svelte/icons/settings';
    import ScrollText from '@lucide/svelte/icons/scroll-text';
    import BarChart3 from '@lucide/svelte/icons/bar-chart-3';
    import Plus from '@lucide/svelte/icons/plus';
    import CircleHelp from '@lucide/svelte/icons/circle-help';
    import LogOut from '@lucide/svelte/icons/log-out';
    import LayoutDashboard from '@lucide/svelte/icons/layout-dashboard';
    import ChevronLeft from '@lucide/svelte/icons/chevron-left';
    import ChevronRight from '@lucide/svelte/icons/chevron-right';
    import Megaphone from '@lucide/svelte/icons/megaphone';
    import CreditCard from '@lucide/svelte/icons/credit-card';
    import Hammer from '@lucide/svelte/icons/hammer';
    import UserRound from '@lucide/svelte/icons/user-round';
    import UserButton from '$lib/users/ui/UserButton.svelte';
    import { useAdminPermissions } from '$lib/admin/utils/auth.svelte';
    import { ADMIN_PERMISSIONS } from '$convex/schema';

    const adminAuth = useAdminPermissions();

    function isActive(path: string) {
        if (path === '/admin') {
            return $page.url.pathname === '/admin';
        }
        return $page.url.pathname.startsWith(path);
    }

    async function handleSignOut() {
        await authClient.signOut();
        goto('/signin');
    }
</script>

<aside class={`${sidebarState.isCollapsed ? 'w-20' : 'w-64'} transition-all duration-300 flex-shrink-0 bg-glass-surface-md dark:bg-glass-surface-md-dark backdrop-blur-md border-r border-glass-border-light dark:border-glass-border-dark flex flex-col justify-between p-4 overflow-hidden relative group shadow-glass-sm`}>
    <!-- Toggle Button -->
    <button
        onclick={() => sidebarState.toggle()}
        class="absolute -right-3 top-10 z-20 flex size-6 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition-opacity hover:bg-slate-50 dark:border-slate-800 dark:bg-background-dark dark:hover:bg-slate-800 lg:opacity-0 lg:group-hover:opacity-100"
    >
        {#if sidebarState.isCollapsed}
            <ChevronRight class="size-3.5" />
        {:else}
            <ChevronLeft class="size-3.5" />
        {/if}
    </button>

    <div class="flex flex-col gap-6">
        <!-- Branding -->
        <div class="flex items-center gap-3 px-2">
            <div class="bg-primary rounded-lg size-10 flex-shrink-0 flex items-center justify-center text-white">
                <ShieldCheck class="size-6" />
            </div>
            {#if !sidebarState.isCollapsed}
                <div class="flex flex-col overflow-hidden">
                    <h1 class="text-base font-bold leading-none truncate">Admin Space</h1>
                    <p class="text-slate-500 dark:text-slate-400 text-xs mt-1 truncate">Global Control</p>
                </div>
            {/if}
        </div>
        <!-- Nav Links -->
        <nav class="flex flex-col gap-1">
            {#if !sidebarState.isCollapsed}
                <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-3">Management</div>
            {/if}

             <a class={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/admin') ? 'bg-primary/20 text-primary shadow-glass-xs' : 'text-slate-600 dark:text-slate-400 hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs'}`} href="/admin" title={sidebarState.isCollapsed ? "Dashboard" : ""}>
                <LayoutDashboard class="size-5 flex-shrink-0" />
                {#if !sidebarState.isCollapsed}
                    <span class="text-sm font-medium truncate">Dashboard</span>
                {/if}
            </a>

            {#if adminAuth.has(ADMIN_PERMISSIONS.ORGANIZATIONS)}
                <a class={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/admin/organizations') ? 'bg-primary/20 text-primary shadow-glass-xs' : 'text-slate-600 dark:text-slate-400 hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs'}`} href="/admin/organizations" title={sidebarState.isCollapsed ? "Organizations" : ""}>
                    <Building2 class="size-5 flex-shrink-0" />
                    {#if !sidebarState.isCollapsed}
                        <span class="text-sm font-medium truncate">Organizations</span>
                    {/if}
                </a>
            {/if}

            {#if adminAuth.has(ADMIN_PERMISSIONS.USERS)}
                <a class={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/admin/users') ? 'bg-primary/20 text-primary shadow-glass-xs' : 'text-slate-600 dark:text-slate-400 hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs'}`} href="/admin/users" title={sidebarState.isCollapsed ? "Platform Users" : ""}>
                    <Users class="size-5 flex-shrink-0" />
                    {#if !sidebarState.isCollapsed}
                        <span class="text-sm font-medium truncate">Platform Users</span>
                    {/if}
                </a>

                <a class={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/admin/members') ? 'bg-primary/20 text-primary shadow-glass-xs' : 'text-slate-600 dark:text-slate-400 hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs'}`} href="/admin/members" title={sidebarState.isCollapsed ? "Platform Members" : ""}>
                    <UserRound class="size-5 flex-shrink-0" />
                    {#if !sidebarState.isCollapsed}
                        <span class="text-sm font-medium truncate">Platform Members</span>
                    {/if}
                </a>
            {/if}

            <a class={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/admin/announcements') ? 'bg-primary/20 text-primary shadow-glass-xs' : 'text-slate-600 dark:text-slate-400 hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs'}`} href="/admin/announcements" title={sidebarState.isCollapsed ? "Announcements" : ""}>
                <Megaphone class="size-5 flex-shrink-0" />
                {#if !sidebarState.isCollapsed}
                    <span class="text-sm font-medium truncate">Announcements</span>
                {/if}
            </a>

            <a class={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/admin/billing') ? 'bg-primary/20 text-primary shadow-glass-xs' : 'text-slate-600 dark:text-slate-400 hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs'}`} href="/admin/billing" title={sidebarState.isCollapsed ? "Billing" : ""}>
                <CreditCard class="size-5 flex-shrink-0" />
                {#if !sidebarState.isCollapsed}
                    <span class="text-sm font-medium truncate">Billing</span>
                {/if}
            </a>

            <a class={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/admin/settings') ? 'bg-primary/20 text-primary shadow-glass-xs' : 'text-slate-600 dark:text-slate-400 hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs'}`} href="/admin/settings" title={sidebarState.isCollapsed ? "Global Settings" : ""}>
                <Settings class="size-5 flex-shrink-0" />
                {#if !sidebarState.isCollapsed}
                    <span class="text-sm font-medium truncate">Global Settings</span>
                {/if}
            </a>

            {#if adminAuth.has(ADMIN_PERMISSIONS.MONITORING)}
                {#if !sidebarState.isCollapsed}
                    <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-6 mb-2 px-3">Monitoring</div>
                {/if}

                <a class={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/admin/monitoring/maintenance') ? 'bg-primary/20 text-primary shadow-glass-xs' : 'text-slate-600 dark:text-slate-400 hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs'}`} href="/admin/monitoring/maintenance" title={sidebarState.isCollapsed ? "Maintenance" : ""}>
                    <Hammer class="size-5 flex-shrink-0" />
                    {#if !sidebarState.isCollapsed}
                        <span class="text-sm font-medium truncate">Maintenance</span>
                    {/if}
                </a>

                <a class={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/admin/monitoring') ? 'bg-primary/20 text-primary shadow-glass-xs' : 'text-slate-600 dark:text-slate-400 hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs'}`} href="/admin/monitoring" title={sidebarState.isCollapsed ? "System Monitoring" : ""}>
                    <BarChart3 class="size-5 flex-shrink-0" />
                    {#if !sidebarState.isCollapsed}
                        <span class="text-sm font-medium truncate">Monitoring</span>
                    {/if}
                </a>
            {/if}
        </nav>
    </div>
    <div class="flex flex-col gap-4">
        {#if adminAuth.has(ADMIN_PERMISSIONS.ORGANIZATIONS)}
            <button class={`flex items-center justify-center gap-2 bg-primary text-white py-2.5 rounded-lg text-sm font-bold transition-opacity hover:opacity-90 ${sidebarState.isCollapsed ? 'px-0' : 'w-full px-4'}`} title={sidebarState.isCollapsed ? "New Organization" : ""}>
                <Plus class="size-[18px] flex-shrink-0" />
                {#if !sidebarState.isCollapsed}
                    <span class="truncate">New Organization</span>
                {/if}
            </button>
        {/if}
        <div class="flex flex-col gap-1">
            <button class="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 text-sm hover:text-slate-900 dark:hover:text-white" title={sidebarState.isCollapsed ? "Support" : ""}>
                <CircleHelp class="size-5 flex-shrink-0" />
                {#if !sidebarState.isCollapsed}
                    <span>Support</span>
                {/if}
            </button>
            <div class={`flex items-center gap-3 px-2 py-2 ${sidebarState.isCollapsed ? 'justify-center' : ''}`}>
                <UserButton popoverPlacement="right-end" />
                {#if !sidebarState.isCollapsed}
                    <div class="flex flex-col overflow-hidden min-w-0">
                        <span class="text-sm font-bold truncate">{$page.data.initialData?.activeUser?.name || 'Admin'}</span>
                        <span class="text-[10px] text-slate-500 truncate">Platform Administrator</span>
                    </div>
                {/if}
            </div>
        </div>
    </div>
</aside>
