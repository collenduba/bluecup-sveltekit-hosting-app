<script lang="ts">
	import { onMount } from 'svelte';
	import { authClient } from '$lib/auth/api/auth-client';
	import { page } from '$app/state';
	import { AUTH_CONSTANTS } from '$convex/auth.constants';

	let userCode: string = $state('');
	let verifyLoading = $state(true);
	let verifyError: string | null = $state(null);
	let verified = $state(false);

	let actionLoading: 'approve' | 'deny' | null = $state(null);
	let actionError: string | null = $state(null);
	let actionDone: 'approved' | 'denied' | null = $state(null);

	onMount(async () => {
		if (!AUTH_CONSTANTS.deviceAuthorization) {
			return;
		}

		userCode = page.params.code ?? '';
		if (!userCode) {
			verifyError = 'Missing code';
			return;
		}

		verifyLoading = true;

		const response = await authClient.device({
			query: { user_code: userCode }
		});

		if (response.error) {
			verifyError = response.error.error_description;
		} else {
			verified = true;
		}

		verifyLoading = false;
	});

	async function handleApprove() {
		actionError = null;
		actionLoading = 'approve';
		const { error } = await authClient.device.approve({ userCode });
		if (error) {
			actionError = error.error_description;
			return;
		} else {
			actionDone = 'approved';
		}
		actionLoading = null;
	}

	async function handleDeny() {
		actionError = null;
		actionLoading = 'deny';
		const { error } = await authClient.device.deny({ userCode });
		if (error) {
			actionError = error.error_description;
			return;
		} else {
			actionDone = 'denied';
		}
		actionLoading = null;
	}
</script>

<section class="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4">
	<div class="glass-surface-md dark:glass-surface-md-dark backdrop-blur-md rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-lg w-full max-w-lg">
		<h1 class="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">Authorize Device</h1>

		{#if AUTH_CONSTANTS.deviceAuthorization}
			{#if verifyLoading}
				<div class="flex items-center gap-3">
					<div class="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
					<p class="text-slate-600 dark:text-slate-400">Verifying your code…</p>
				</div>
			{:else if verifyError}
				<div class="rounded-xl bg-error-500/10 text-error-500 border border-error-500/20 mb-4 p-3">
					<p>{verifyError}</p>
				</div>
				<p class="text-sm text-slate-600 dark:text-slate-400 opacity-80">
					Check that you opened this page from the device and that the URL contains a valid code.
				</p>
			{:else if actionDone === 'approved'}
				<div class="rounded-xl bg-success-500/10 text-success-500 border border-success-500/20 mb-4 p-3">
					<p>Success! You approved the request.</p>
				</div>
				<p class="text-slate-600 dark:text-slate-400 opacity-80">
					You can return to the device now. The device should connect automatically.
				</p>
			{:else if actionDone === 'denied'}
				<div class="rounded-xl bg-warning-500/10 text-warning-500 border border-warning-500/20 mb-4 p-3">
					<p>Request denied.</p>
				</div>
				<p class="text-slate-600 dark:text-slate-400 opacity-80">You can close this window.</p>
			{:else if verified}
				<p class="mb-6 text-slate-600 dark:text-slate-400 opacity-80">Do you want to sign in on your device?</p>

				{#if actionError}
					<div class="rounded-xl bg-error-500/10 text-error-500 border border-error-500/20 mb-4 p-3">
						<p>{actionError}</p>
					</div>
				{/if}

				<div class="flex justify-end gap-3">
					<button
						class="btn preset-filled-surface-500"
						onclick={handleDeny}
						disabled={!!actionLoading}
					>
						{actionLoading === 'deny' ? 'Denying…' : 'Deny'}
					</button>
					<button
						class="btn preset-filled-primary-500"
						onclick={handleApprove}
						disabled={!!actionLoading}
					>
						{actionLoading === 'approve' ? 'Approving…' : 'Approve'}
					</button>
				</div>
			{/if}
		{:else}
			<p class="text-slate-600 dark:text-slate-400 opacity-80">Device authorization is not enabled.</p>
		{/if}
	</div>
</section>
