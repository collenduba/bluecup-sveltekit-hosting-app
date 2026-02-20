<script lang="ts">
	import type { PageProps } from './$types';
	import * as Dialog from '$lib/primitives/ui/dialog';
	import InviteMembers from '$lib/organizations/ui/InviteMembers.svelte';
	import { useQuery } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { useAuth } from '@mmailaender/convex-better-auth-svelte/svelte';

	let { data }: PageProps = $props();

	const auth = useAuth();
	const activeOrganizationResponse = useQuery(
		api.organizations.queries.getActiveOrganization,
		() => (auth.isAuthenticated ? {} : 'skip'),
		() => ({
			initialData: (data.initialData as any)?.activeOrganization
		})
	);

	const activeOrganization = $derived(activeOrganizationResponse?.data);

	const entitlementsQuery = useQuery(api.billing.getEntitlements, () =>
		auth.isAuthenticated ? {} : 'skip'
	);
	const entitlements = $derived(entitlementsQuery.data);

	let inviteDialogOpen = $state(false);
</script>

<div class="mx-auto flex w-full max-w-7xl animate-fade-in-out flex-col gap-6 p-8">
	<!-- Actions -->
	<div class="flex justify-end gap-3">
		<Dialog.Root bind:open={inviteDialogOpen}>
					<Dialog.Trigger
						class="flex items-center gap-2 rounded-lg border border-glass-border-light dark:border-glass-border-dark bg-glass-surface-md dark:bg-glass-surface-md-dark backdrop-blur-sm px-4 py-2 text-sm font-bold text-slate-700 dark:text-slate-200 transition-all hover:bg-glass-surface-lg dark:hover:bg-glass-surface-lg-dark hover:shadow-glass-xs"
					>
						<span class="material-symbols-outlined text-lg">person_add</span>
						Invite Member
					</Dialog.Trigger>
					<Dialog.Content class="max-w-100">
						<Dialog.Header>
							<Dialog.Title>Invite new members</Dialog.Title>
						</Dialog.Header>
						<InviteMembers
							onSuccess={() => (inviteDialogOpen = false)}
							initialData={data.initialData as any}
						/>
						<Dialog.CloseX />
					</Dialog.Content>
				</Dialog.Root>
				<button
					class="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:shadow-glass-md"
				>
					New Project
				</button>
			</div>

	<!-- Stats Grid -->
	<div class="grid grid-cols-1 gap-4 md:grid-cols-4">
		<div
			class="rounded-xl border border-glass-border-light dark:border-glass-border-dark bg-glass-surface-md dark:bg-glass-surface-md-dark backdrop-blur-md p-5 shadow-glass-sm"
		>
			<div class="mb-2 flex items-center justify-between">
				<p class="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
					Total Members
				</p>
				<span
					class="material-symbols-outlined rounded-lg bg-emerald-50 dark:bg-emerald-500/10 p-1.5 text-emerald-500"
					>groups</span
				>
			</div>
			<p class="text-2xl font-bold dark:text-white">
				{activeOrganization?.members?.length || 0}
			</p>
			<p class="mt-2 flex items-center gap-1 text-[11px] font-bold text-emerald-500">
				<span class="material-symbols-outlined text-sm">trending_up</span> Real-time count
			</p>
		</div>
		<div
			class="rounded-xl border border-glass-border-light dark:border-glass-border-dark bg-glass-surface-md dark:bg-glass-surface-md-dark backdrop-blur-md p-5 shadow-glass-sm"
		>
			<div class="mb-2 flex items-center justify-between">
				<p class="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
					Active Projects
				</p>
				<span
					class="material-symbols-outlined rounded-lg bg-blue-50 dark:bg-blue-500/10 p-1.5 text-blue-500"
					>layers</span
				>
			</div>
			<p class="text-2xl font-bold dark:text-white">8</p>
			<p class="mt-2 text-[11px] font-medium text-slate-400">2 pending approval</p>
		</div>
		<div
			class="rounded-xl border border-glass-border-light dark:border-glass-border-dark bg-glass-surface-md dark:bg-glass-surface-md-dark backdrop-blur-md p-5 shadow-glass-sm"
		>
			<div class="mb-2 flex items-center justify-between">
				<p class="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
					Storage Used
				</p>
				<span
					class="material-symbols-outlined rounded-lg bg-amber-50 dark:bg-amber-500/10 p-1.5 text-amber-500"
					>database</span
				>
			</div>
			<p class="text-2xl font-bold dark:text-white">4.2 GB</p>
			<p class="mt-2 text-[11px] font-medium text-slate-400">of 20 GB (Pro Plan)</p>
		</div>
		<div
			class="rounded-xl border border-glass-border-light dark:border-glass-border-dark bg-glass-surface-md dark:bg-glass-surface-md-dark backdrop-blur-md p-5 shadow-glass-sm"
		>
			<div class="mb-2 flex items-center justify-between">
				<p class="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
					API Requests
				</p>
				<span
					class="material-symbols-outlined rounded-lg bg-purple-50 dark:bg-purple-500/10 p-1.5 text-purple-500"
					>api</span
				>
			</div>
			<p class="text-2xl font-bold dark:text-white">12.5k</p>
			<p class="mt-2 flex items-center gap-1 text-[11px] font-bold text-emerald-500">
				All systems operational
			</p>
		</div>
	</div>

	<!-- Main Content Split -->
	<div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
		<!-- Activity Feed (Left 2/3) -->
		<div class="flex flex-col gap-4 lg:col-span-2">
			<div
				class="h-full overflow-hidden rounded-xl border border-glass-border-light dark:border-glass-border-dark bg-glass-surface-md dark:bg-glass-surface-md-dark backdrop-blur-md shadow-glass-sm"
			>
				<div
					class="flex items-center justify-between border-b border-glass-border-light dark:border-glass-border-dark bg-glass-surface-xs dark:bg-glass-surface-xs-dark px-5 py-4"
				>
					<h3 class="font-bold text-slate-900 dark:text-white">Recent Activity</h3>
					<button class="text-xs font-bold text-primary hover:underline">View All</button>
				</div>
				<div class="divide-y divide-glass-border-light dark:divide-glass-border-dark">
					<div
						class="flex items-start gap-3 p-4 transition-colors hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark"
					>
						<div
							class="flex size-8 items-center justify-center rounded-full border border-glass-border-light dark:border-glass-border-dark bg-glass-surface-xs dark:bg-glass-surface-xs-dark text-xs font-bold text-slate-600 dark:text-slate-400"
						>
							SM
						</div>
						<div class="flex-1">
							<p class="text-sm text-slate-900 dark:text-white">
								<span class="font-bold">Sarah Miller</span> updated the
								<span class="cursor-pointer font-semibold text-primary hover:underline"
									>Marketing Campaign</span
								> project settings.
							</p>
							<p class="mt-1 text-xs text-slate-500 dark:text-slate-400">2 hours ago</p>
						</div>
					</div>
					<div
						class="flex items-start gap-3 p-4 transition-colors hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark"
					>
						<div
							class="flex size-8 items-center justify-center rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-100 dark:bg-emerald-900/30 text-xs font-bold text-emerald-600 dark:text-emerald-400"
						>
							api
						</div>
						<div class="flex-1">
							<p class="text-sm text-slate-900 dark:text-white">
								<span class="font-bold">System</span> automatically backed up database.
							</p>
							<p class="mt-1 text-xs text-slate-500 dark:text-slate-400">4 hours ago</p>
						</div>
					</div>
					<div
						class="flex items-start gap-3 p-4 transition-colors hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark"
					>
						<div
							class="flex size-8 items-center justify-center rounded-full border border-glass-border-light dark:border-glass-border-dark bg-glass-surface-xs dark:bg-glass-surface-xs-dark text-xs font-bold text-slate-600 dark:text-slate-400"
						>
							AR
						</div>
						<div class="flex-1">
							<p class="text-sm text-slate-900 dark:text-white">
								<span class="font-bold">Alex Rivera</span> invited
								<span class="font-semibold text-slate-700 dark:text-slate-300">Kevin Malone</span> to
								the workspace.
							</p>
							<p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Yesterday at 4:30 PM</p>
						</div>
					</div>
					<div
						class="flex items-start gap-3 p-4 transition-colors hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark"
					>
						<div
							class="flex size-8 items-center justify-center rounded-full border border-blue-200 dark:border-blue-800 bg-blue-100 dark:bg-blue-900/30 text-xs font-bold text-blue-600 dark:text-blue-400"
						>
							pay
						</div>
						<div class="flex-1">
							<p class="text-sm text-slate-900 dark:text-white">
								<span class="font-bold">Billing</span> monthly invoice #INV-2024-001 was paid successfully.
							</p>
							<p class="mt-1 text-xs text-slate-500 dark:text-slate-400">2 days ago</p>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Right Sidebar (Usage/Status) -->
		<div class="flex flex-col gap-6">
			<!-- Plan Status -->
			<div
				class="rounded-xl border border-glass-border-light dark:border-glass-border-dark bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-900 p-6 text-white shadow-glass-md backdrop-blur-md"
			>
				<div class="mb-4 flex items-center gap-3">
					<div class="rounded-lg bg-white/10 p-2">
						<span class="material-symbols-outlined text-xl">star</span>
					</div>
					<div>
						<h4 class="text-sm font-bold">Pro Plan</h4>
						<p class="text-xs text-slate-400">Renews on Nov 1, 2024</p>
					</div>
				</div>
				<div class="mb-4 flex flex-col gap-2">
					<div class="flex justify-between text-xs font-medium text-slate-300">
						<span>Seats Used</span>
						<span>24 / 50</span>
					</div>
					<div class="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
						<div class="h-full rounded-full bg-emerald-500" style="width: 48%;"></div>
					</div>
				</div>
				<a
					class="flex w-full items-center justify-center rounded-lg bg-white py-2 text-xs font-bold text-slate-900 transition-colors hover:bg-slate-100 hover:shadow-glass-xs"
					href="/settings/billing">Manage Subscription</a
				>
			</div>

			<!-- Quick Links -->
			<div
				class="overflow-hidden rounded-xl border border-glass-border-light dark:border-glass-border-dark bg-glass-surface-md dark:bg-glass-surface-md-dark backdrop-blur-md shadow-glass-sm"
			>
				<div
					class="border-b border-glass-border-light dark:border-glass-border-dark bg-glass-surface-xs dark:bg-glass-surface-xs-dark px-5 py-3"
				>
					<h3 class="text-sm font-bold text-slate-900 dark:text-white">Quick Actions</h3>
				</div>
				<div class="flex flex-col gap-1 p-2">
					<button
						class="group flex items-center gap-3 rounded-lg p-2 text-left transition-all hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs {!entitlements?.webhooks ? 'opacity-75' : ''}"
						onclick={() => (window.location.href = entitlements?.webhooks ? '/settings/api' : '/settings/billing')}
					>
						<span class="material-symbols-outlined text-slate-400 group-hover:text-primary"
							>{entitlements?.webhooks ? 'webhook' : 'lock'}</span
						>
						<div class="flex-1">
							<div class="flex items-center gap-2">
								<p
									class="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-primary"
								>
									Configure Webhooks
								</p>
								{#if !entitlements?.webhooks}
									<span class="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary"
										>PRO</span
									>
								{/if}
							</div>
							<p class="text-xs text-slate-500 dark:text-slate-400">Connect external tools</p>
						</div>
					</button>
					<button
						class="group flex items-center gap-3 rounded-lg p-2 text-left transition-all hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs {!entitlements?.customDomains ? 'opacity-75' : ''}"
						onclick={() => (window.location.href = entitlements?.customDomains ? '/settings/domains' : '/settings/billing')}
					>
						<span class="material-symbols-outlined text-slate-400 group-hover:text-primary"
							>{entitlements?.customDomains ? 'domain' : 'lock'}</span
						>
						<div class="flex-1">
							<div class="flex items-center gap-2">
								<p
									class="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-primary"
								>
									Custom Domain
								</p>
								{#if !entitlements?.customDomains}
									<span class="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary"
										>PRO</span
									>
								{/if}
							</div>
							<p class="text-xs text-slate-500 dark:text-slate-400">Setup white-labelling</p>
						</div>
					</button>
					<button
						class="group flex items-center gap-3 rounded-lg p-2 text-left transition-all hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark hover:shadow-glass-xs"
					>
						<span class="material-symbols-outlined text-slate-400 group-hover:text-primary"
							>help</span
						>
						<div>
							<p
								class="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-primary"
							>
								Contact Support
							</p>
							<p class="text-xs text-slate-500 dark:text-slate-400">Get help with your workspace</p>
						</div>
					</button>
				</div>
			</div>
		</div>
	</div>
</div>
