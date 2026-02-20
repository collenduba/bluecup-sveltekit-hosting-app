<script lang="ts">
	import { useQuery, useConvexClient } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import DataView from '$lib/primitives/ui/data-view/DataView.svelte';
	import { Loader2, Plus, Copy, Trash2, Edit2 } from '@lucide/svelte';
	import { toast } from 'svelte-sonner';
	import RoleEditor from '$lib/admin/ui/RoleEditor.svelte';

	const roles = useQuery(api.admin.listRoles, {});
	const client = useConvexClient();

	let editorOpen = $state(false);
	let selectedRole = $state<any>(null);

	async function handleDuplicate(id: any) {
		try {
			await client.mutation(api.admin.duplicateRole, { id });
			toast.success('Role duplicated successfully');
		} catch (error: any) {
			toast.error(error.message || 'Failed to duplicate role');
		}
	}

	async function handleDelete(id: any) {
		if (!confirm('Are you sure you want to delete this role?')) return;
		try {
			await client.mutation(api.admin.deleteRole, { id });
			toast.success('Role deleted successfully');
		} catch (error: any) {
			toast.error(error.message || 'Failed to delete role');
		}
	}

	function openCreate() {
		selectedRole = null;
		editorOpen = true;
	}

	function openEdit(role: any) {
		selectedRole = role;
		editorOpen = true;
	}
</script>

<RoleEditor bind:open={editorOpen} role={selectedRole} />

<div class="flex flex-col gap-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold tracking-tight">Administrative Roles</h1>
			<p class="text-sm text-slate-500">Manage granular permissions for platform administrators.</p>
		</div>
		<button
			onclick={openCreate}
			class="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
		>
			<Plus size={18} />
			Create Role
		</button>
	</div>

	{#if roles.isLoading}
		<div class="flex h-64 items-center justify-center">
			<Loader2 class="animate-spin text-primary" size={32} />
		</div>
	{:else if roles.error}
		<div class="rounded-lg border border-danger/20 bg-danger/5 p-4 text-sm text-danger">
			{roles.error.message}
		</div>
	{:else if roles.data}
		<DataView
			data={roles.data}
			columns={[
				{ id: 'name', header: 'Role Name', accessorKey: 'name', sortable: true },
				{ id: 'description', header: 'Description', accessorKey: 'description' },
				{
					id: 'permissions',
					header: 'Permissions',
					cell: permissionsCell
				},
				{
					id: 'actions',
					header: '',
					cell: actionsCell
				}
			]}
			onItemClick={openEdit}
		/>
	{/if}
</div>

{#snippet permissionsCell(role: any)}
	<div class="flex flex-wrap gap-1">
		{#each role.permissions as permission}
			<span
				class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-400"
			>
				{permission}
			</span>
		{/each}
	</div>
{/snippet}

{#snippet actionsCell(role: any)}
	<div class="flex justify-end gap-2">
		<button
			onclick={(e) => {
				e.stopPropagation();
				handleDuplicate(role._id);
			}}
			class="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
			title="Duplicate"
		>
			<Copy size={16} />
		</button>
		<button
			onclick={(e) => {
				e.stopPropagation();
				openEdit(role);
			}}
			class="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-primary dark:hover:bg-slate-800"
			title="Edit"
		>
			<Edit2 size={16} />
		</button>
		<button
			onclick={(e) => {
				e.stopPropagation();
				handleDelete(role._id);
			}}
			class="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-danger dark:hover:bg-slate-800"
			title="Delete"
		>
			<Trash2 size={16} />
		</button>
	</div>
{/snippet}
