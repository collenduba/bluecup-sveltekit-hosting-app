<script lang="ts">
	// Primitives
	import * as Dialog from '$lib/primitives/ui/dialog';
	import * as Drawer from '$lib/primitives/ui/drawer';
	import * as Avatar from '$lib/primitives/ui/avatar';
	import * as Select from '$lib/primitives/ui/select';
	import { Portal } from '@ark-ui/svelte/portal';
	import { createListCollection } from '@ark-ui/svelte/select';
	import { toast } from 'svelte-sonner';
    import DataView from '$lib/primitives/ui/data-view/DataView.svelte';
	// Icons
	import SearchIcon from '@lucide/svelte/icons/search';
	import TrashIcon from '@lucide/svelte/icons/trash';
	import PencilIcon from '@lucide/svelte/icons/pencil';

	// API
	import { useQuery, useConvexClient } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { useRoles } from '$lib/organizations/api/roles.svelte';
	import { authClient } from '$lib/auth/api/auth-client';
	import { useAuth } from '@mmailaender/convex-better-auth-svelte/svelte';

	// API Types
	type Member = typeof authClient.$Infer.Member;
	type Role = Member['role'];
	import type { FunctionReturnType } from 'convex/server';
	type GetActiveOrganizationType = FunctionReturnType<
		typeof api.organizations.queries.getActiveOrganization
	>;
	type GetActiveUserType = FunctionReturnType<typeof api.users.queries.getActiveUser>;

	// Props
	let {
		initialData
	}: {
		initialData?: {
			activeUser?: GetActiveUserType;
			activeOrganization?: GetActiveOrganizationType;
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
	const activeUserResponse = useQuery(
		api.users.queries.getActiveUser,
		() => (auth.isAuthenticated ? {} : 'skip'),
		() => ({
			initialData: initialData?.activeUser
		})
	);
	const activeOrganizationResponse = useQuery(
		api.organizations.queries.getActiveOrganization,
		() => (auth.isAuthenticated ? {} : 'skip'),
		() => ({
			initialData: initialData?.activeOrganization
		})
	);
	// Derived data
	const activeUser = $derived(activeUserResponse?.data);
	const activeOrganization = $derived(activeOrganizationResponse?.data);
	const members = $derived(activeOrganization?.members);

	// State
	let selectedUserId: string | null = $state(null);
	let searchQuery: string = $state('');
	let isDialogOpen: boolean = $state(false);
	let isDrawerOpen: boolean = $state(false);
	let selectedMember: Member | null = $state(null);

	const rolesCollection = createListCollection({
		items: [
			{ label: 'Admin', value: 'admin' },
			{ label: 'Member', value: 'member' }
		]
	});

	/**
	 * Filter and sort members based on search query and role
	 */
	const filteredMembers = $derived.by(() => {
		if (!members) return [];

		return members
			.filter((member) => {
				if (!searchQuery) return true;

				const memberName = member.user?.name || '';
				const memberEmail = member.user?.email || '';
				const query = searchQuery.toLowerCase();

				return (
					memberName.toLowerCase().includes(query) || memberEmail.toLowerCase().includes(query)
				);
			})
			.sort((a, b) => {
				// Sort by role (owner first, then admin, then member)
				const roleOrder: Record<Role, number> = {
					owner: 0,
					admin: 1,
					member: 2
				};

				// Primary sort by role
				const roleDiff = roleOrder[a.role] - roleOrder[b.role];
				if (roleDiff !== 0) return roleDiff;

				// Secondary sort by name
				return (a.user?.name || '').localeCompare(b.user?.name || '');
			});
	});

	// Member currently targeted for removal (by selectedUserId)
	const memberToRemove: Member | null = $derived(
		selectedUserId ? (members?.find((m) => m.id === selectedUserId) ?? null) : null
	);

	/**
	 * Handles updating a member's role
	 */
	async function handleUpdateRole(memberId: string, newRole: Role): Promise<void> {
		if (newRole === 'owner') return; // Cannot set someone as owner this way

        try {
            await client.mutation(api.organizations.members.mutations.updateMemberRole, {
                memberId,
                role: newRole
            });
            toast.success('Role updated successfully!');
			isDrawerOpen = false;
        } catch (err: any) {
            toast.error(err.message || 'Failed to update role');
        }
	}

	/**
	 * Handles removing a member from the organization
	 */
	async function handleRemoveMember(): Promise<void> {
		if (!selectedUserId || !activeOrganization?.id) return;

        try {
            await client.mutation(api.organizations.members.mutations.removeMember, {
                memberId: selectedUserId,
                organizationId: activeOrganization.id
            });
            toast.success('Member removed successfully!');
			isDialogOpen = false;
			isDrawerOpen = false;
        } catch (err: any) {
            toast.error(err.message || 'Failed to remove member');
        }
	}

	/**
	 * Check if current user can edit a member
	 */
	function canEditMember(member: Member): boolean {
		if (!isOwnerOrAdmin) return false;
		if (member.id === activeUser?._id) return false;
		if (member.role === 'owner') return false;

		// If current user is admin, they can't edit other admins
		if (activeUser && members) {
			const currentUserMember = members.find((m) => m.id === activeUser._id);
			if (currentUserMember?.role === 'admin' && member.role === 'admin') {
				return false;
			}
		}

		return true;
	}

	/**
	 * Handle member card click
	 */
	function handleMemberCardClick(member: Member): void {
		if (canEditMember(member)) {
			selectedMember = member;
			isDrawerOpen = true;
		}
	}
</script>

{#snippet memberUserSnippet(member: any)}
	<div class="flex items-center space-x-2">
		<div class="avatar">
			<div class="size-8 sm:size-5">
				<Avatar.Root class="size-8 sm:size-5">
					<Avatar.Image src={member.user?.image} alt={member.user?.name || 'User'} />
					<Avatar.Fallback>
						<Avatar.Marble name={member.user?.name || 'User'} />
					</Avatar.Fallback>
				</Avatar.Root>
			</div>
		</div>
		<span class="truncate text-sm font-medium">{member.user?.name || 'Loading...'}</span>
	</div>
{/snippet}

{#snippet memberRoleSnippet(member: any)}
	{#if isOwnerOrAdmin && member.id !== activeUser?._id && member.role !== 'owner'}
		<Select.Root
			collection={rolesCollection}
			value={[member.role]}
			onSelect={(e) => handleUpdateRole(member.id, e.value as Role)}
		>
			<Select.Trigger class="w-full text-sm h-8" />
			<Portal>
				<Select.Content>
					{#each rolesCollection.items as item (item.value)}
						<Select.Item {item}>
							<Select.ItemText>{item.label}</Select.ItemText>
							<Select.ItemIndicator>✓</Select.ItemIndicator>
						</Select.Item>
					{/each}
				</Select.Content>
			</Portal>
		</Select.Root>
	{:else if member.role === 'owner'}
		<span class="badge preset-filled-primary-50-950 border-primary-200-800 h-7 border px-2">
			Owner
		</span>
	{:else if member.role === 'admin'}
		<span class="badge preset-filled-warning-50-950 border-warning-200-800 h-7 border px-2">
			Admin
		</span>
	{:else}
		<span class="badge preset-filled-surface-300-700 border-surface-400-600 h-7 border px-2">
			Member
		</span>
	{/if}
{/snippet}

{#snippet memberActionsSnippet(member: any)}
	<div class="flex justify-end space-x-2">
		{#if isOwnerOrAdmin && member.id !== activeUser?._id && member.role !== 'owner'}
			<button
				type="button"
				class="btn-icon preset-filled-surface-200-800 hover:preset-filled-error-300-700"
				onclick={() => {
					selectedUserId = member.id;
					isDialogOpen = true;
				}}
			>
				<TrashIcon class="size-4 opacity-70" />
			</button>
		{/if}
	</div>
{/snippet}

{#snippet emailCell(m: any)}
	{m.user?.email || 'Loading...'}
{/snippet}

{#if members}
	<div class="flex h-full flex-col p-4">
		<DataView
			data={filteredMembers}
			columns={[
				{ id: 'name', header: 'Name', cell: memberUserSnippet },
				{ id: 'email', header: 'Email', cell: emailCell },
				{ id: 'role', header: 'Role', cell: memberRoleSnippet },
				{ id: 'actions', header: '', cell: memberActionsSnippet }
			]}
			onSearch={(q) => (searchQuery = q)}
			onItemClick={handleMemberCardClick}
		/>

		<!-- Shared Remove Member Dialog -->
		<Dialog.Root bind:open={isDialogOpen}>
			<Dialog.Content class="z-[60] md:max-w-108">
				<Dialog.Header class="flex-shrink-0">
					<Dialog.Title>Remove member</Dialog.Title>
				</Dialog.Header>
				<Dialog.Description>
					Are you sure you want to remove the member {memberToRemove
						? memberToRemove.user.name
						: ''}?
				</Dialog.Description>

				<Dialog.Footer class="flex-shrink-0">
					<button type="button" class="btn preset-tonal" onclick={() => (isDialogOpen = false)}>
						Cancel
					</button>
					<button type="button" class="btn preset-filled-error-500" onclick={handleRemoveMember}>
						Confirm
					</button>
				</Dialog.Footer>
			</Dialog.Content>
		</Dialog.Root>

		<!-- Mobile Drawer -->
		<Drawer.Root bind:open={isDrawerOpen}>
			<Drawer.Content>
				<Drawer.Header>
					<Drawer.Title>Edit Member</Drawer.Title>
				</Drawer.Header>
				<div class="">
					{#if selectedMember}
						<!-- Member Info -->
						<div class="flex items-center gap-3 pt-1 pb-8">
							<div class="avatar">
								<div class="size-12">
									<Avatar.Root class="size-12">
										<Avatar.Image src={selectedMember.user.image} alt={selectedMember.user.name} />
										<Avatar.Fallback>
											<Avatar.Marble name={selectedMember.user.name} />
										</Avatar.Fallback>
									</Avatar.Root>
								</div>
							</div>
							<div class="flex flex-col">
								<span>{selectedMember.user.name}</span>
								<p class="text-surface-700-300 text-sm">{selectedMember.user.email}</p>
							</div>
						</div>

						<!-- Actions -->
						<div class="flex flex-col gap-3">
							<!-- Role Select -->
							<label class="flex-1">
								<span class="label">Role</span>
								<Select.Root
									collection={rolesCollection}
									value={[selectedMember.role]}
									onSelect={(e) => handleUpdateRole(selectedMember!.id, e.value as Role)}
								>
									<Select.Trigger class="w-full" placeholder="Select role" />
									<Portal>
										<Select.Content>
											{#each rolesCollection.items as item (item.value)}
												<Select.Item {item}>
													<Select.ItemText>{item.label}</Select.ItemText>
													<Select.ItemIndicator>✓</Select.ItemIndicator>
												</Select.Item>
											{/each}
										</Select.Content>
									</Portal>
								</Select.Root>
							</label>

							<!-- Remove Button -->
							<div class="flex flex-col justify-end">
								<button
									type="button"
									class="btn preset-filled-surface-300-700"
									onclick={() => {
										selectedUserId = selectedMember!.id;
										isDrawerOpen = false;
										isDialogOpen = true;
									}}
								>
									<TrashIcon class="size-4" /> Remove
								</button>
							</div>
						</div>
					{:else}
						<div class="text-surface-500 p-4 text-center">No member selected</div>
					{/if}
				</div></Drawer.Content
			>
		</Drawer.Root>
	</div>
{:else if !activeOrganization || !activeUser}
	<div>Failed to load members</div>
{:else}
	<div>Loading members...</div>
{/if}
