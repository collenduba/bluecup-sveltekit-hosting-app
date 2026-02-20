<script lang="ts">
	import { useConvexClient } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { toast } from 'svelte-sonner';
	import Loader2Icon from '@lucide/svelte/icons/loader-2';

	let { onSuccessfulCreate } = $props<{ onSuccessfulCreate?: () => void }>();

	const client = useConvexClient();

	let name = $state('');
	let description = $state('');
	let price = $state(0); // in dollars for the UI
	let interval = $state<'month' | 'year' | 'one_time'>('month');
	let currency = $state('usd');
	let isCreating = $state(false);

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		isCreating = true;

		try {
			await client.action(api.admin.createProduct, {
				name,
				description: description || undefined,
				price: Math.round(price * 100), // convert to cents
				interval,
				currency
			});

			toast.success('Product created successfully');
			name = '';
			description = '';
			price = 0;
			onSuccessfulCreate?.();
		} catch (err: any) {
			toast.error(`Failed to create product: ${err.message}`);
		} finally {
			isCreating = false;
		}
	}
</script>

<form onsubmit={handleSubmit} class="space-y-4">
	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
		<div class="space-y-2">
			<label for="name" class="text-sm font-medium">Product Name</label>
			<input id="name" type="text" bind:value={name} required class="input" placeholder="e.g. Pro Plan" />
		</div>
		<div class="space-y-2">
			<label for="price" class="text-sm font-medium">Price (USD)</label>
			<input id="price" type="number" step="0.01" bind:value={price} required class="input" placeholder="0.00" />
		</div>
	</div>

	<div class="space-y-2">
		<label for="description" class="text-sm font-medium">Description</label>
		<textarea id="description" bind:value={description} class="textarea" placeholder="Tell users what they get..."></textarea>
	</div>

	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
		<div class="space-y-2">
			<label for="interval" class="text-sm font-medium">Billing Interval</label>
			<select id="interval" bind:value={interval} class="select">
				<option value="month">Monthly</option>
				<option value="year">Yearly</option>
				<option value="one_time">One-time</option>
			</select>
		</div>
		<div class="space-y-2">
			<label for="currency" class="text-sm font-medium">Currency</label>
			<select id="currency" bind:value={currency} class="select">
				<option value="usd">USD</option>
				<option value="eur">EUR</option>
				<option value="gbp">GBP</option>
			</select>
		</div>
	</div>

	<div class="flex justify-end pt-4">
		<button type="submit" class="btn preset-filled-primary-500" disabled={isCreating}>
			{#if isCreating}
				<Loader2Icon class="mr-2 h-4 w-4 animate-spin" />
				Creating...
			{:else}
				Create Product
			{/if}
		</button>
	</div>
</form>
