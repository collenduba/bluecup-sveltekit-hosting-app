<script lang="ts">
	import { page } from '$app/state';
	import { sidebarState } from '$lib/primitives/utils/sidebarState.svelte';
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import UserButton from '$lib/users/ui/UserButton.svelte';
	import { useQuery } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { useAuth } from '@mmailaender/convex-better-auth-svelte/svelte';

	const auth = useAuth();
	const activeOrganizationResponse = useQuery(
		api.organizations.queries.getActiveOrganization,
		() => (auth.isAuthenticated ? {} : 'skip')
	);

	const activeOrganization = $derived(activeOrganizationResponse?.data);
	const isAdmin = $derived(page.data.initialData?.activeUser?.isAdmin);
	const isSettings = $derived(page.url.pathname.startsWith('/settings'));

	const settingsLinks = [
		{ href: '/settings/general', label: 'General', icon: 'settings' },
		{ href: '/settings/profile', label: 'Personal Profile', icon: 'person' },
		{ href: '/settings/members', label: 'Members', icon: 'group' },
		{ href: '/settings/roles', label: 'Roles & Permissions', icon: 'admin_panel_settings' },
		{ href: '/settings/billing', label: 'Billing', icon: 'credit_card' },
		{ href: '/settings/sso', label: 'SSO', icon: 'lock' },
		{ href: '/settings/domains', label: 'Domains', icon: 'language' },
		{ href: '/settings/api', label: 'API Keys', icon: 'api' }
	];
</script>

<aside
	class={`${sidebarState.isCollapsed ? 'w-20' : 'w-64'} transition-all duration-300 flex-shrink-0 flex flex-col justify-between border-r border-glass-border-light dark:border-glass-border-dark bg-glass-surface-md dark:bg-glass-surface-md-dark backdrop-blur-md p-4 overflow-hidden relative group shadow-glass-sm`}
>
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

	<div class="flex flex-col gap-8">
		<div class="flex items-center gap-3 px-2">
			<div
				class="flex size-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary text-white shadow-lg shadow-primary/20"
			>
				<span class="material-symbols-outlined text-2xl">layers</span>
			</div>
			{#if !sidebarState.isCollapsed}
				<div class="flex flex-col overflow-hidden">
					<h1 class="text-base leading-tight font-bold text-slate-900 dark:text-white truncate">
						{activeOrganization?.name || 'Workspace'}
					</h1>
					<p class="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
						{isSettings ? 'Settings' : 'Tenant Workspace'}
					</p>
				</div>
			{/if}
		</div>
		<nav class="flex flex-col gap-1">
			{#if isSettings}
				<!-- Back to App link -->
				<a
					class="mb-4 flex items-center gap-3 rounded-lg px-3 py-2 text-primary transition-colors hover:bg-primary/5 font-bold"
					href="/dashboard"
				>
					<span class="material-symbols-outlined text-xl flex-shrink-0">arrow_back</span>
					{#if !sidebarState.isCollapsed}
						<p class="text-sm truncate">Back to App</p>
					{/if}
				</a>

				{#each settingsLinks as link}
					<a
						class="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200 {page.url.pathname.startsWith(link.href)
							? 'bg-primary/20 text-primary shadow-glass-xs'
							: 'text-slate-600 hover:bg-glass-surface-sm dark:text-slate-400 dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs'}"
						href={link.href}
						title={sidebarState.isCollapsed ? link.label : ''}
					>
						<span class="material-symbols-outlined text-xl flex-shrink-0">{link.icon}</span>
						{#if !sidebarState.isCollapsed}
							<p class="text-sm font-medium truncate">{link.label}</p>
						{/if}
					</a>
				{/each}
			{:else}
				<a
					class="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200 {page.url.pathname === '/dashboard'
						? 'bg-primary/20 text-primary shadow-glass-xs'
						: 'text-slate-600 hover:bg-glass-surface-sm dark:text-slate-400 dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs'}"
					href="/dashboard"
					title={sidebarState.isCollapsed ? 'Overview' : ''}
				>
					<span class="material-symbols-outlined text-xl flex-shrink-0">dashboard</span>
					{#if !sidebarState.isCollapsed}
						<p class="text-sm font-medium truncate">Overview</p>
					{/if}
				</a>
				<a
					class="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200 {page.url.pathname.startsWith('/settings')
						? 'bg-primary/20 text-primary shadow-glass-xs'
						: 'text-slate-600 hover:bg-glass-surface-sm dark:text-slate-400 dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs'}"
					href="/settings"
					title={sidebarState.isCollapsed ? 'Settings' : ''}
				>
					<span class="material-symbols-outlined text-xl flex-shrink-0">settings</span>
					{#if !sidebarState.isCollapsed}
						<p class="text-sm font-semibold truncate">Settings</p>
					{/if}
				</a>

				{#if isAdmin}
					<div class="my-2 h-px bg-glass-border-light dark:bg-glass-border-dark"></div>
					<a
						class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-purple-600 transition-all duration-200 hover:bg-purple-50 dark:text-purple-400 dark:hover:bg-purple-900/20 hover:shadow-glass-xs"
						href="/admin"
						title={sidebarState.isCollapsed ? 'Admin Panel' : ''}
					>
						<span class="material-symbols-outlined text-xl flex-shrink-0">admin_panel_settings</span>
						{#if !sidebarState.isCollapsed}
							<p class="text-sm font-bold truncate">Admin Panel</p>
						{/if}
					</a>
				{/if}
			{/if}
		</nav>
	</div>
	<div class="flex flex-col gap-2">
		<div class="mx-2 mb-2 h-px bg-slate-200 dark:bg-slate-800"></div>
		<div
			class={`flex items-center gap-3 px-2 py-2 ${sidebarState.isCollapsed ? 'justify-center' : ''}`}
		>
			<UserButton popoverPlacement="right-end" />
			{#if !sidebarState.isCollapsed}
				<div class="flex flex-col items-start overflow-hidden min-w-0">
					<p class="w-full truncate text-sm font-bold text-slate-900 dark:text-white">
						{page.data.initialData?.activeUser?.name || 'User'}
					</p>
					<p class="w-full truncate text-xs text-slate-500 dark:text-slate-400">Personal Profile</p>
				</div>
				<span
					class="material-symbols-outlined ml-auto text-slate-400 transition-colors group-hover:text-primary"
					>unfold_more</span
				>
			{/if}
		</div>
	</div>
</aside>
