<script lang="ts">
	import { useQuery, useConvexClient } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { page } from '$app/state';
	import { Loader2, Trash2, ArrowLeft, Edit2, LogOut } from '@lucide/svelte';
	import { toast } from 'svelte-sonner';
	import type { Id } from '$convex/_generated/dataModel';
    import DataView from '$lib/primitives/ui/data-view/DataView.svelte';

	const userId = $derived(page.params.id as Id<'user'>);
	const userDetails = useQuery(api.admin.getUserDetails, () => (userId ? { userId } : 'skip'));

	const client = useConvexClient();

	let isEditing = $state(false);
	let editForm = $state({
		name: '',
		email: '',
		role: ''
	});

	$effect(() => {
		if (userDetails.data && userDetails.data.user) {
			editForm.name = userDetails.data.user.name || '';
			editForm.email = userDetails.data.user.email || '';
			editForm.role = userDetails.data.organization?.role || '';
		}
	});

	async function handleSave() {
		try {
			await client.mutation(api.admin.updateUser, {
				userId,
				name: editForm.name,
				email: editForm.email,
				role: editForm.role || undefined
			});
			toast.success('User updated successfully');
			isEditing = false;
		} catch (e: any) {
			toast.error('Failed to update user: ' + e.message);
		}
	}

	async function handleDelete() {
		if (!confirm('Are you sure you want to delete this user? This action cannot be undone.'))
			return;
		try {
			await client.mutation(api.admin.deleteUser, { userId });
			toast.success('User deleted successfully');
			window.location.href = '/admin/users';
		} catch (e: any) {
			toast.error('Failed to delete user: ' + e.message);
		}
	}

	async function handleRevokeSession(sessionId: Id<'session'>) {
		if (!confirm('Revoke this session?')) return;
		try {
			await client.mutation(api.admin.revokeUserSession, { sessionId });
			toast.success('Session revoked');
		} catch (e: any) {
			toast.error('Failed to revoke session: ' + e.message);
		}
	}
</script>

{#snippet providerCell(account: any)}
	<span class="font-medium capitalize">{account.providerId}</span>
{/snippet}

{#snippet sessionInfo(session: any)}
	<div class="flex flex-col">
		<span class="text-xs font-medium">{session.userAgent || 'Unknown Device'}</span>
		<span class="text-[10px] text-muted">{session.ipAddress || 'Unknown IP'}</span>
	</div>
{/snippet}

{#snippet sessionActions(session: any)}
	<button
		class="rounded p-1 text-red-500 hover:bg-red-50"
		onclick={() => handleRevokeSession(session._id)}
		title="Revoke Session"
	>
		<LogOut class="h-4 w-4" />
	</button>
{/snippet}

<div class="space-y-6">
	<!-- Actions -->
	<div class="flex justify-end gap-3">
        {#if userDetails.data?.isPlatformOperator}
            <span class="badge-purple">Platform Operator</span>
        {/if}
        <button class="btn-destructive" onclick={handleDelete}>
            <Trash2 class="mr-2 h-4 w-4" />
            Delete User
        </button>
	</div>

	<!-- Content -->
	{#if userDetails.isLoading}
		<div class="flex justify-center p-12">
			<Loader2 class="h-8 w-8 animate-spin text-slate-400" />
		</div>
	{:else if userDetails.error}
		<div class="rounded-lg bg-red-50 p-4 text-red-600">Error: {userDetails.error.message}</div>
	{:else if userDetails.data && userDetails.data.user}
		{@const user = userDetails.data.user}
		{@const org = userDetails.data.organization}

		<div class="grid gap-6 md:grid-cols-2">
			<!-- Profile Section -->
			<div class="card p-6">
				<div class="mb-4 flex items-center justify-between">
					<h2 class="text-xl font-semibold">Profile</h2>
					{#if !isEditing}
						<button class="btn-ghost" onclick={() => (isEditing = true)}>
							<Edit2 class="mr-2 h-4 w-4" /> Edit
						</button>
					{:else}
						<div class="flex gap-2">
							<button class="btn-ghost" onclick={() => (isEditing = false)}>Cancel</button>
							<button class="btn-primary" onclick={handleSave}>Save</button>
						</div>
					{/if}
				</div>

				<div class="space-y-4">
					{#if isEditing}
						<div class="space-y-2">
							<label class="label">Name</label>
							<input class="input" type="text" bind:value={editForm.name} />
						</div>
						<div class="space-y-2">
							<label class="label">Email</label>
							<input class="input" type="email" bind:value={editForm.email} />
						</div>
						{#if org}
							<div class="space-y-2">
								<label class="label">Organization Role</label>
								<select class="input" bind:value={editForm.role}>
									<option value="owner">Owner</option>
									<option value="admin">Admin</option>
									<option value="member">Member</option>
								</select>
							</div>
						{/if}
					{:else}
						<div class="grid grid-cols-3 gap-y-4 text-sm">
							<span class="text-muted">ID</span>
							<span class="col-span-2 font-mono text-xs">{user._id}</span>

							<span class="text-muted">Name</span>
							<span class="col-span-2 font-medium">{user.name}</span>

							<span class="text-muted">Email</span>
							<span class="col-span-2">{user.email}</span>

							<span class="text-muted">Verified</span>
							<span class="col-span-2">{user.emailVerified ? 'Yes' : 'No'}</span>
						</div>
					{/if}
				</div>
			</div>

			<!-- Organization Section -->
			<div class="card p-6">
				<h2 class="mb-4 text-xl font-semibold">Organization</h2>
				{#if org}
					<div class="space-y-4">
						<div class="flex items-center gap-3">
							<div
								class="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 font-bold text-slate-500"
							>
								{org.name.charAt(0)}
							</div>
							<div>
								<div class="font-bold">{org.name}</div>
								<div class="text-xs text-muted">ID: {org.id}</div>
							</div>
						</div>
						<div class="mt-4 grid grid-cols-2 gap-4">
							<div class="rounded border bg-slate-50 p-3">
								<div class="text-xs text-muted uppercase">Role</div>
								<div class="font-medium capitalize">{org.role}</div>
							</div>
						</div>
					</div>
				{:else}
					<p class="text-sm text-muted italic">User does not belong to any organization.</p>
				{/if}
			</div>

			<!-- Security Section -->
			<div class="col-span-1 card p-6 md:col-span-2">
				<h2 class="mb-4 text-xl font-semibold">Security</h2>

				<div class="grid gap-6 md:grid-cols-2">
					<!-- Accounts -->
					<div>
						<h3 class="mb-3 text-sm font-bold text-muted uppercase">Connected Accounts</h3>
						{#if userDetails.data.accounts.length > 0}
							<DataView
								data={userDetails.data.accounts}
								columns={[
									{ id: 'provider', header: 'Provider', cell: providerCell },
									{ id: 'id', header: 'Account ID', accessorKey: 'accountId' }
								]}
							/>
						{:else}
							<p class="text-sm text-muted">No connected accounts.</p>
						{/if}
					</div>

					<!-- Sessions -->
					<div>
						<h3 class="mb-3 text-sm font-bold text-muted uppercase">Active Sessions</h3>
						{#if userDetails.data.sessions.length > 0}
							<DataView
								data={userDetails.data.sessions}
								columns={[
									{ id: 'info', header: 'Device / IP', cell: sessionInfo },
									{ id: 'actions', header: '', cell: sessionActions }
								]}
							/>
						{:else}
							<p class="text-sm text-muted">No active sessions.</p>
						{/if}
					</div>
				</div>
			</div>
		</div>
	{:else}
		<div class="p-12 text-center">User not found</div>
	{/if}
</div>

<style>
    @reference "tailwindcss/theme";
	.btn-icon {
		@apply inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-sm font-medium ring-offset-white dark:ring-offset-slate-950 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-slate-950 dark:ring-slate-300 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50;
	}
	.btn-destructive {
		@apply inline-flex h-10 items-center justify-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white ring-offset-white dark:ring-offset-slate-950 transition-colors hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-slate-950 dark:ring-slate-300 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50;
	}
	.btn-primary {
		@apply inline-flex h-9 items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white ring-offset-white dark:ring-offset-slate-950 transition-colors hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-slate-950 dark:ring-slate-300 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50;
	}
	.btn-ghost {
		@apply inline-flex h-9 items-center justify-center rounded-md px-4 py-2 text-sm font-medium ring-offset-white dark:ring-offset-slate-950 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-slate-950 dark:ring-slate-300 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50;
	}
	.card {
		@apply rounded-xl border bg-white text-slate-950 shadow-sm;
	}
	.badge-purple {
		@apply inline-flex items-center rounded-full border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-xs font-semibold text-purple-700 transition-colors focus:ring-2 focus:ring-slate-950 dark:ring-slate-300 focus:ring-offset-2 focus:outline-none;
	}
	.label {
		@apply text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70;
	}
	.input {
		@apply flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white dark:ring-offset-slate-950 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50;
	}
	.text-muted {
		@apply text-slate-500;
	}
</style>
