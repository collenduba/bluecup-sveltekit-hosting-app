<script lang="ts">
	import { useConvexClient } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { Loader2, Plus } from '@lucide/svelte';
	import { toast } from 'svelte-sonner';

	let open = $state(false);
	let name = $state('');
	let slug = $state('');
	let isLoading = $state(false);

	const client = useConvexClient();

	function generateSlug(text: string) {
		return text
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/(^-|-$)+/g, '');
	}

	$effect(() => {
		if (name) {
			slug = generateSlug(name);
		}
	});

	async function handleSubmit(e: Event) {
		e.preventDefault();
		if (!name || !slug) return;

		isLoading = true;
		try {
			await client.mutation(api.admin.createOrganization, { name, slug });
			toast.success('Organization created successfully');
			open = false;
			name = '';
			slug = '';
		} catch (error: any) {
			toast.error('Failed to create organization: ' + error.message);
		} finally {
			isLoading = false;
		}
	}
</script>

<button
	class="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
	onclick={() => (open = true)}
>
	<Plus class="mr-2 h-4 w-4" />
	Create Organization
</button>

{#if open}
	<div class="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" aria-hidden="true"></div>
	<div class="fixed inset-0 z-50 flex items-center justify-center p-4">
		<div
			class="w-full max-w-md rounded-lg border bg-card text-card-foreground shadow-lg animate-in fade-in zoom-in-95 duration-200"
			role="dialog"
			aria-modal="true"
		>
			<div class="p-6 space-y-4">
				<h2 class="text-lg font-semibold">Create Organization</h2>
				<form onsubmit={handleSubmit} class="space-y-4">
					<div class="space-y-2">
						<label for="name" class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
							Name
						</label>
						<input
							id="name"
							type="text"
							bind:value={name}
							class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
							placeholder="Acme Corp"
							required
						/>
					</div>
					<div class="space-y-2">
						<label for="slug" class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
							Slug
						</label>
						<input
							id="slug"
							type="text"
							bind:value={slug}
							class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
							placeholder="acme-corp"
							required
						/>
					</div>
					<div class="flex justify-end gap-2 pt-2">
						<button
							type="button"
							class="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
							onclick={() => (open = false)}
						>
							Cancel
						</button>
						<button
							type="submit"
							disabled={isLoading}
							class="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
						>
							{#if isLoading}
								<Loader2 class="mr-2 h-4 w-4 animate-spin" />
							{/if}
							Create
						</button>
					</div>
				</form>
			</div>
		</div>
	</div>
{/if}
