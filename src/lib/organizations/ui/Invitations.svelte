<script lang="ts">
	// Primitives
	import * as Dialog from '$lib/primitives/ui/dialog';
	import { toast } from 'svelte-sonner';
    import DataView from '$lib/primitives/ui/data-view/DataView.svelte';
	// Icons
	import SearchIcon from '@lucide/svelte/icons/search';
	import Loader2Icon from '@lucide/svelte/icons/loader-2';

	// API
	import { useQuery, useConvexClient } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { useRoles } from '$lib/organizations/api/roles.svelte';
	import { authClient } from '$lib/auth/api/auth-client';
	import { useAuth } from '@mmailaender/convex-better-auth-svelte/svelte';

	// Types
	type Role = typeof authClient.$Infer.Member.role;
	import type { FunctionReturnType } from 'convex/server';
	type ListInvitationsType = FunctionReturnType<
		typeof api.organizations.invitations.queries.listInvitations
	>;

	// Props
	let {
		initialData
	}: {
		initialData?: {
			invitationList?: ListInvitationsType;
			role?: Role;
		};
	} = $props();

	// Auth
	const auth = useAuth();
    const client = useConvexClient();
	const roles = useRoles({}, () => ({
		initialData: initialData?.role
	}));
	const isOwnerOrAdmin = $derived(roles.hasOwnerOrAdminRole);

	// Queries
	const invitationListResponse = useQuery(
		api.organizations.invitations.queries.listInvitations,
		() => (auth.isAuthenticated ? {} : 'skip'),
		() => ({
			initialData: initialData?.invitationList
		})
	);
	const invitationList = $derived(invitationListResponse?.data);

	// State
	let selectedInvitationId: string | null = $state(null);
	let searchQuery: string = $state('');
	let isRevokeDialogOpen: boolean = $state(false);
	let isRevoking: boolean = $state(false);

	// Selected invitation for dialog text
	const selectedInvitation = $derived.by(
		() => invitationList?.find((i) => i.id === selectedInvitationId) ?? null
	);

	/**
	 * Filter invitations based on search query and only show pending invitations
	 */
	const filteredInvitations = $derived.by(() => {
		if (!invitationList) return [];

		return invitationList
			.filter((invitation) => {
				// Only show pending invitations
				if (invitation.status !== 'pending') return false;
				if (!searchQuery) return true;
				return invitation.email.toLowerCase().includes(searchQuery.toLowerCase());
			})
			.sort((a, b) => {
				// Sort by role (owner first, then admin, then member)
				const roleOrder: Record<Role, number> = {
					owner: 0,
					admin: 1,
					member: 2
				};

				// Primary sort by role
				const roleDiff = roleOrder[a.role as Role] - roleOrder[b.role as Role];
				if (roleDiff !== 0) return roleDiff;

				// Secondary sort by email
				return a.email.localeCompare(b.email);
			});
	});

	/**
	 * Handles revoking an invitation
	 */
	async function handleRevokeInvitation(): Promise<void> {
		if (!selectedInvitationId) return;

		isRevoking = true;
		try {
            // Use Convex action instead of mutation
			await client.action(api.organizations.invitations.mutations.revokeInvitation, {
				invitationId: selectedInvitationId
			});

			toast.success('Invitation revoked successfully');
			isRevokeDialogOpen = false;
			selectedInvitationId = null;
		} catch (err: any) {
			toast.error(err.message || 'Failed to revoke the invitation');
		} finally {
			isRevoking = false;
		}
	}

	/**
	 * Handle search input change
	 */
	function handleSearchChange(e: Event): void {
		const target = e.target as HTMLInputElement;
		searchQuery = target.value;
	}
</script>

{#snippet roleBadge(invitation: any)}
	{#if invitation.role === 'owner'}
		<span class="badge preset-filled-primary-50-950 border-primary-200-800 h-6 border px-2">
			Owner
		</span>
	{:else if invitation.role === 'admin'}
		<span class="badge preset-filled-warning-50-950 border-warning-200-800 h-6 border px-2">
			Admin
		</span>
	{:else}
		<span class="badge preset-filled-surface-300-700 border-surface-400-600 h-6 border px-2">
			Member
		</span>
	{/if}
{/snippet}

{#snippet inviteActionsSnippet(invitation: any)}
	<div class="flex justify-end">
		{#if isOwnerOrAdmin}
			<button
				type="button"
				class="btn btn-sm preset-filled-surface-300-700"
				onclick={() => {
					selectedInvitationId = invitation.id;
					isRevokeDialogOpen = true;
				}}
			>
				Revoke
			</button>
		{/if}
	</div>
{/snippet}

{#snippet expiresCell(i: any)}
	{new Date(i.expiresAt).toLocaleDateString()}
{/snippet}

{#if !invitationList}
	<div>Loading invitations...</div>
{:else if filteredInvitations.length === 0 && !searchQuery}
	<div class="text-surface-600-400 p-8 text-center">
		<p>No pending invitations.</p>
	</div>
{:else}
	<div class="flex h-full flex-col p-4">
		<DataView
			data={filteredInvitations}
			columns={[
				{ id: 'user', header: 'User', accessorKey: 'email' },
				{ id: 'expires', header: 'Expires', cell: expiresCell },
				{ id: 'role', header: 'Role', cell: roleBadge },
				{ id: 'actions', header: '', cell: inviteActionsSnippet }
			]}
			onSearch={(q) => (searchQuery = q)}
		/>
	</div>

	<Dialog.Root bind:open={isRevokeDialogOpen}>
		<Dialog.Content class="md:max-w-108">
			<Dialog.Header class="flex-shrink-0">
				<Dialog.Title>Revoke invitation</Dialog.Title>
			</Dialog.Header>

			<article class="flex-shrink-0 px-6">
				<p class="opacity-60">
					Are you sure you want to revoke the invitation
					{#if selectedInvitation}
						sent to {selectedInvitation.email}?
					{:else}
						?
					{/if}
				</p>
			</article>

			<Dialog.Footer class="w-full flex-shrink-0 p-6">
				<button
					type="button"
					class="btn preset-tonal"
					disabled={isRevoking}
					onclick={() => (isRevokeDialogOpen = false)}
				>
					Cancel
				</button>

				<button
					type="button"
					class="btn preset-filled-error-500"
					onclick={handleRevokeInvitation}
					disabled={isRevoking}
					aria-busy={isRevoking}
				>
					{#if isRevoking}
						<Loader2Icon class="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
						Revoking...
					{:else}
						Confirm
					{/if}
				</button>
			</Dialog.Footer>
		</Dialog.Content>
	</Dialog.Root>
{/if}
