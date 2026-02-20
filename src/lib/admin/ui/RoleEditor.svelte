<script lang="ts">
	import { useConvexClient } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { ADMIN_PERMISSIONS } from '$convex/schema';
	import * as Dialog from '$lib/primitives/ui/dialog';
	import { toast } from 'svelte-sonner';
	import { Loader2 } from '@lucide/svelte';

	let { open = $bindable(), role = null, onSuccess } = $props<{
		open: boolean;
		role?: any;
		onSuccess?: () => void;
	}>();

	let name = $state('');
	let description = $state('');
	let permissions = $state<string[]>([]);
	let isSubmitting = $state(false);

	const client = useConvexClient();

	const permissionOptions = [
		{ id: ADMIN_PERMISSIONS.USERS, label: 'User Management', description: 'View and manage platform users.' },
		{ id: ADMIN_PERMISSIONS.ORGANIZATIONS, label: 'Organization Management', description: 'Manage tenants and organizations.' },
		{ id: ADMIN_PERMISSIONS.BILLING, label: 'Billing & Subscriptions', description: 'Access financial data and manage plans.' },
		{ id: ADMIN_PERMISSIONS.MONITORING, label: 'System Monitoring', description: 'Access logs and system metrics.' }
	];

	function togglePermission(id: string) {
		if (permissions.includes(id)) {
			permissions = permissions.filter((p) => p !== id);
		} else {
			permissions = [...permissions, id];
		}
	}

	async function handleSubmit(e: Event) {
		e.preventDefault();
		if (!name) {
			toast.error('Please enter a role name');
			return;
		}

		isSubmitting = true;
		try {
			if (role) {
				await client.mutation(api.admin.updateRole, {
					id: role._id,
					name,
					description,
					permissions
				});
				toast.success('Role updated successfully');
			} else {
				await client.mutation(api.admin.createRole, {
					name,
					description,
					permissions
				});
				toast.success('Role created successfully');
			}
			open = false;
			onSuccess?.();
		} catch (error: any) {
			toast.error(error.message || 'An error occurred');
		} finally {
			isSubmitting = false;
		}
	}

	$effect(() => {
		if (open && role) {
			name = role.name;
			description = role.description || '';
			permissions = [...role.permissions];
		} else if (open && !role) {
			name = '';
			description = '';
			permissions = [];
		}
	});
</script>

<Dialog.Root bind:open>
	<Dialog.Content class="sm:max-w-[500px]">
		<Dialog.Header>
			<Dialog.Title>{role ? 'Edit Role' : 'Create New Role'}</Dialog.Title>
			<Dialog.Description>
				Define the name and permission set for this administrative role.
			</Dialog.Description>
		</Dialog.Header>

		<form onsubmit={handleSubmit} class="grid gap-6 py-4">
			<div class="grid gap-2">
				<label for="name" class="text-sm font-bold">Role Name</label>
				<input
					id="name"
					bind:value={name}
					placeholder="e.g. Support Agent"
					class="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
					required
				/>
			</div>

			<div class="grid gap-2">
				<label for="description" class="text-sm font-bold text-slate-700 dark:text-slate-300">Description</label>
				<textarea
					id="description"
					bind:value={description}
					placeholder="Describe what this role is for..."
					class="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
				></textarea>
			</div>

			<div class="grid gap-3">
				<span class="text-sm font-bold">Permissions</span>
				<div class="grid gap-3">
					{#each permissionOptions as option}
						<button
							type="button"
							onclick={() => togglePermission(option.id)}
							class={`flex flex-col items-start gap-1 rounded-lg border p-3 text-left transition-all hover:bg-slate-50 dark:hover:bg-slate-900 ${
								permissions.includes(option.id)
									? 'border-primary/50 bg-primary/5 ring-1 ring-primary/50'
									: 'border-slate-200 dark:border-slate-800'
							}`}
						>
							<div class="flex w-full items-center justify-between">
								<span class="text-sm font-bold">{option.label}</span>
								{#if permissions.includes(option.id)}
									<span class="material-symbols-outlined text-primary text-[18px]">check_circle</span>
								{/if}
							</div>
							<p class="text-xs text-slate-500">{option.description}</p>
						</button>
					{/each}
				</div>
			</div>

			<div class="flex justify-end gap-3 mt-4">
				<button
					type="button"
					onclick={() => (open = false)}
					class="rounded-lg px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
				>
					Cancel
				</button>
				<button
					type="submit"
					disabled={isSubmitting}
					class="flex items-center gap-2 rounded-lg bg-primary px-6 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 disabled:opacity-50"
				>
					{#if isSubmitting}
						<Loader2 class="animate-spin" size={16} />
					{/if}
					{role ? 'Update Role' : 'Create Role'}
				</button>
			</div>
		</form>
		<Dialog.CloseX />
	</Dialog.Content>
</Dialog.Root>
