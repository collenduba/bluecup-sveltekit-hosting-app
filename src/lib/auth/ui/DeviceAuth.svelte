<script lang="ts">
	import { authClient } from '$lib/auth/api/auth-client';
	import { toast } from 'svelte-sonner';
	import Loader2Icon from '@lucide/svelte/icons/loader-2';

	let userCode = $state('');
	let loading = $state(false);
	let success = $state(false);

	async function handleSubmit() {
		if (!userCode) return;
		loading = true;
		try {
            // Cast authClient to any to avoid type errors with missing plugins
			const res = await (authClient as any).deviceAuthorization.verifyUserCode({
				userCode
			});

			if (res.error) {
				toast.error(res.error.message || 'Verification failed');
			} else {
				toast.success('Device authorized successfully!');
				success = true;
			}
		} catch (e) {
			toast.error('Failed to authorize device');
		} finally {
			loading = false;
		}
	}
</script>

<div class="flex min-h-screen items-center justify-center bg-surface-50-950 p-4">
	<div class="w-full max-w-sm space-y-6 rounded-container border border-surface-200-800 bg-surface-50-950 p-6 shadow-xl">
		<div class="space-y-2 text-center">
			<h1 class="text-2xl font-bold">Device Activation</h1>
			<p class="text-sm text-surface-600-400">Enter the code displayed on your device.</p>
		</div>

		{#if success}
			<div class="rounded-container bg-success-500/10 p-4 text-center text-success-500">
				<p class="font-medium">Success!</p>
				<p class="text-sm">You have successfully authorized the device.</p>
			</div>
		{:else}
			<form onsubmit={(e) => { e.preventDefault(); handleSubmit(); }} class="space-y-4">
				<div class="space-y-2">
					<input
						type="text"
						class="input text-center text-2xl tracking-widest uppercase font-mono"
						placeholder="USER-CODE"
						bind:value={userCode}
						required
					/>
				</div>

				<button type="submit" class="btn w-full preset-filled-primary-500" disabled={loading || !userCode}>
					{#if loading}
						<Loader2Icon class="mr-2 size-4 animate-spin" />
					{/if}
					Authorize Device
				</button>
			</form>
		{/if}
	</div>
</div>
