<script lang="ts">
	import { useQuery, useConvexClient } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { page } from '$app/state';
	import { Loader2, Trash2, ArrowLeft, Plus, X, Save, Edit2 } from '@lucide/svelte';
	import { toast } from 'svelte-sonner';
	import type { Id } from '$convex/_generated/dataModel';
	import DataView from '$lib/primitives/ui/data-view/DataView.svelte';

	const orgId = $derived(page.params.id as Id<'organization'>);

	const org = useQuery(api.admin.getOrganization, () => orgId ? { organizationId: orgId } : 'skip');
	const roles = useQuery(api.admin.listOrganizationRoles, () => orgId ? { organizationId: orgId, paginationOpts: { numItems: 100, cursor: null } } : 'skip');
	const members = useQuery(api.admin.listOrganizationMembers, () => orgId ? { organizationId: orgId, paginationOpts: { numItems: 50, cursor: null } } : 'skip');
	const invitations = useQuery(api.admin.listOrganizationInvitations, () => orgId ? { organizationId: orgId, paginationOpts: { numItems: 50, cursor: null } } : 'skip');

	const client = useConvexClient();

	let activeTab = $state('overview');
	let isEditingProfile = $state(false);
	let editName = $state('');
	let editSlug = $state('');
	let isUpdating = $state(false);

	$effect(() => {
		if (org.data && !isEditingProfile) {
			editName = org.data.name;
			editSlug = org.data.slug;
		}
	});

	async function handleDelete() {
		if (!confirm('Are you sure you want to delete this organization? This action cannot be undone.'))
			return;
		try {
			await client.mutation(api.admin.deleteOrganization, { organizationId: orgId });
			toast.success('Organization deleted successfully');
			window.location.href = '/admin/organizations';
		} catch (e: any) {
			toast.error('Failed to delete organization: ' + e.message);
		}
	}

	async function handleUpdateProfile() {
		if (!editName || !editSlug) return;
		isUpdating = true;
		try {
			await client.mutation(api.admin.updateOrganization, {
				organizationId: orgId,
				name: editName,
				slug: editSlug
			});
			toast.success('Organization updated successfully');
			isEditingProfile = false;
		} catch (e: any) {
			toast.error('Failed to update organization: ' + e.message);
		} finally {
			isUpdating = false;
		}
	}

	async function removeMember(memberId: Id<'member'>) {
		if (!confirm('Are you sure you want to remove this member?')) return;
		try {
			await client.mutation(api.admin.removeMember, { memberId });
			toast.success('Member removed');
		} catch (e: any) {
			toast.error('Failed to remove member: ' + e.message);
		}
	}

	async function updateMemberRole(memberId: Id<'member'>, role: string) {
		try {
			await client.mutation(api.admin.updateMemberRole, { memberId, role });
			toast.success('Member role updated');
		} catch (e: any) {
			toast.error('Failed to update member role: ' + e.message);
		}
	}

	async function revokeInvitation(invitationId: Id<'invitation'>) {
		if (!confirm('Are you sure you want to revoke this invitation?')) return;
		try {
			await client.mutation(api.admin.revokeInvitation, { invitationId });
			toast.success('Invitation revoked');
		} catch (e: any) {
			toast.error('Failed to revoke invitation: ' + e.message);
		}
	}
</script>

{#snippet memberUser(member: any)}
	<div class="flex items-center gap-2">
		{#if member.user?.image}
			<img src={member.user.image} alt={member.user.name ?? 'User'} class="h-6 w-6 rounded-full" />
		{/if}
		{member.user?.name ?? 'Unknown'}
	</div>
{/snippet}

{#snippet memberRole(member: any)}
	<select
		class="rounded-md border border-input bg-transparent px-2 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
		value={member.role}
		onchange={(e) => updateMemberRole(member._id, e.currentTarget.value)}
	>
		<option value="owner">Owner</option>
		<option value="admin">Admin</option>
		<option value="member">Member</option>
		{#if roles.data?.page}
			{#each roles.data.page as role}
				<option value={role.role}>{role.role}</option>
			{/each}
		{/if}
	</select>
{/snippet}

{#snippet memberActions(member: any)}
	<button
		class="inline-flex h-8 w-8 items-center justify-center rounded-md text-destructive hover:bg-destructive/10"
		onclick={() => removeMember(member._id)}
	>
		<Trash2 class="h-4 w-4" />
	</button>
{/snippet}

{#snippet inviteActions(invite: any)}
	<button
		class="inline-flex h-8 w-8 items-center justify-center rounded-md text-destructive hover:bg-destructive/10"
		onclick={() => revokeInvitation(invite._id)}
		title="Revoke Invitation"
	>
		<Trash2 class="h-4 w-4" />
	</button>
{/snippet}

{#snippet emailCell(m: any)}
	{m.user?.email ?? 'Unknown'}
{/snippet}

{#snippet joinedCell(m: any)}
	{new Date(m.createdAt).toLocaleDateString()}
{/snippet}

{#snippet roleCreatedCell(r: any)}
	{new Date(r.createdAt).toLocaleDateString()}
{/snippet}

{#snippet inviteSentCell(i: any)}
	{new Date(i.createdAt).toLocaleDateString()}
{/snippet}

<div class="space-y-6">
	<div class="flex justify-end gap-3">
		<button
			class="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground ring-offset-background transition-colors hover:bg-destructive/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
			onclick={handleDelete}
		>
			<Trash2 class="h-4 w-4" />
			Delete Organization
		</button>
	</div>

	<!-- Tabs Navigation -->
	<div class="border-b">
		<nav class="-mb-px flex space-x-8" aria-label="Tabs">
			{#each ['overview', 'members', 'roles', 'invitations'] as tab}
				<button
					onclick={() => (activeTab = tab)}
					class:border-primary={activeTab === tab}
					class:text-primary={activeTab === tab}
					class:border-transparent={activeTab !== tab}
					class:text-muted-foreground={activeTab !== tab}
					class="whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium capitalize hover:border-gray-300 hover:text-gray-700"
				>
					{tab}
				</button>
			{/each}
		</nav>
	</div>

	<div class="mt-6">
		{#if activeTab === 'overview'}
			<div class="grid gap-6 md:grid-cols-2">
				<div class="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
					<div class="mb-4 flex items-center justify-between">
						<h2 class="text-xl font-semibold">Profile</h2>
						{#if !isEditingProfile}
							<button
								class="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground"
								onclick={() => (isEditingProfile = true)}
							>
								<Edit2 class="h-4 w-4" />
							</button>
						{/if}
					</div>

					{#if org.isLoading}
						<Loader2 class="h-6 w-6 animate-spin text-muted-foreground" />
					{:else if org.error}
						<p class="text-red-500">Error: {org.error.message}</p>
					{:else if org.data}
						{#if isEditingProfile}
							<div class="space-y-4">
								<div class="grid gap-2">
									<label for="edit-name" class="text-sm font-medium">Name</label>
									<input
										id="edit-name"
										bind:value={editName}
										class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
									/>
								</div>
								<div class="grid gap-2">
									<label for="edit-slug" class="text-sm font-medium">Slug</label>
									<input
										id="edit-slug"
										bind:value={editSlug}
										class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
									/>
								</div>
								<div class="flex justify-end gap-2">
									<button
										class="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
										onclick={() => {
											isEditingProfile = false;
											editName = org.data.name;
											editSlug = org.data.slug;
										}}
									>
										Cancel
									</button>
									<button
										class="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
										onclick={handleUpdateProfile}
										disabled={isUpdating}
									>
										{#if isUpdating}
											<Loader2 class="mr-2 h-4 w-4 animate-spin" />
										{/if}
										Save
									</button>
								</div>
							</div>
						{:else}
							<div class="space-y-4">
								<div class="grid grid-cols-3 gap-2 text-sm">
									<span class="font-medium text-muted-foreground">ID</span>
									<span class="col-span-2 font-mono text-xs">{org.data._id}</span>

									<span class="font-medium text-muted-foreground">Name</span>
									<span class="col-span-2">{org.data.name}</span>

									<span class="font-medium text-muted-foreground">Slug</span>
									<span class="col-span-2">{org.data.slug}</span>

									<span class="font-medium text-muted-foreground">Created At</span>
									<span class="col-span-2">{new Date(org.data.createdAt).toLocaleString()}</span>
								</div>
							</div>
						{/if}
					{:else}
						<p>Organization not found</p>
					{/if}
				</div>

				<div class="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
					<h2 class="mb-4 text-xl font-semibold">Usage & Stats</h2>
					{#if members.isLoading || roles.isLoading || invitations.isLoading}
						<Loader2 class="h-6 w-6 animate-spin text-muted-foreground" />
					{:else}
						<div class="grid gap-4 sm:grid-cols-2">
							<div class="rounded-md border p-4">
								<div class="text-sm font-medium text-muted-foreground">Members</div>
								<div class="text-2xl font-bold">{members.data?.page.length ?? 0}</div>
							</div>
							<div class="rounded-md border p-4">
								<div class="text-sm font-medium text-muted-foreground">Roles</div>
								<div class="text-2xl font-bold">{roles.data?.page.length ?? 0}</div>
							</div>
							<div class="rounded-md border p-4">
								<div class="text-sm font-medium text-muted-foreground">Invitations</div>
								<div class="text-2xl font-bold">{invitations.data?.page.length ?? 0}</div>
							</div>
						</div>
					{/if}
				</div>
			</div>
		{:else if activeTab === 'members'}
			<div class="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
				<h2 class="mb-4 text-xl font-semibold">Members</h2>
				{#if members.isLoading}
					<Loader2 class="h-6 w-6 animate-spin text-muted-foreground" />
				{:else if members.error}
					<p class="text-red-500">Error: {members.error.message}</p>
				{:else if members.data}
					{#if members.data.page.length === 0}
						<p class="text-sm text-muted-foreground">No members found.</p>
					{:else}
						<DataView
							data={members.data.page}
							columns={[
								{ id: 'user', header: 'User', cell: memberUser },
								{ id: 'email', header: 'Email', cell: emailCell },
								{ id: 'role', header: 'Role', cell: memberRole },
								{ id: 'joined', header: 'Joined', cell: joinedCell },
								{ id: 'actions', header: '', cell: memberActions }
							]}
						/>
					{/if}
				{/if}
			</div>
		{:else if activeTab === 'roles'}
			<!-- Roles Content -->
			<div class="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
				<div class="mb-4 flex items-center justify-between">
					<h2 class="text-xl font-semibold">Dynamic Roles</h2>
				</div>

				{#if roles.isLoading}
					<Loader2 class="h-6 w-6 animate-spin text-muted-foreground" />
				{:else if roles.error}
					<p class="text-red-500">Error: {roles.error.message}</p>
				{:else if roles.data}
					{#if roles.data.page.length === 0}
						<p class="text-sm text-muted-foreground">No custom roles defined.</p>
					{:else}
						<DataView
							data={roles.data.page}
							columns={[
								{ id: 'role', header: 'Role', accessorKey: 'role' },
								{ id: 'created', header: 'Created', cell: roleCreatedCell }
							]}
						/>
					{/if}
				{/if}
			</div>
		{:else if activeTab === 'invitations'}
			<div class="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
				<h2 class="mb-4 text-xl font-semibold">Pending Invitations</h2>
				{#if invitations.isLoading}
					<Loader2 class="h-6 w-6 animate-spin text-muted-foreground" />
				{:else if invitations.error}
					<p class="text-red-500">Error: {invitations.error.message}</p>
				{:else if invitations.data}
					{#if invitations.data.page.length === 0}
						<p class="text-sm text-muted-foreground">No pending invitations.</p>
					{:else}
						<DataView
							data={invitations.data.page}
							columns={[
								{ id: 'email', header: 'Email', accessorKey: 'email' },
								{ id: 'role', header: 'Role', accessorKey: 'role' },
								{ id: 'status', header: 'Status', accessorKey: 'status' },
								{ id: 'sent', header: 'Sent At', cell: inviteSentCell },
								{ id: 'actions', header: '', cell: inviteActions }
							]}
						/>
					{/if}
				{/if}
			</div>
		{/if}
	</div>
</div>
