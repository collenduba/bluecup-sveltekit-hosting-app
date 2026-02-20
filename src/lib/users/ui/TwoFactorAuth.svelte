<script lang="ts">
	import { authClient } from '$lib/auth/api/auth-client';
	import { toast } from 'svelte-sonner';
	import QRCode from 'qrcode';
	import * as Dialog from '$lib/primitives/ui/dialog';
	import { useQuery } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { useAuth } from '@mmailaender/convex-better-auth-svelte/svelte';

	// Icons
	import ShieldCheckIcon from '@lucide/svelte/icons/shield-check';
	import Loader2Icon from '@lucide/svelte/icons/loader-2';

	let { initialData }: { initialData?: any } = $props();

	const auth = useAuth();
	const activeUserResponse = useQuery(
		api.users.queries.getActiveUser,
		() => (auth.isAuthenticated ? {} : 'skip'),
		() => ({
			initialData: initialData?.activeUser
		})
	);
	const activeUser = $derived(activeUserResponse?.data);

	let isEnabled = $derived(activeUser?.twoFactorEnabled ?? false);

	let isDialogOpen = $state(false);
	let step = $state<'password' | 'qr' | 'backup'>('password');
	let password = $state('');
	let totpCode = $state('');
	let isLoading = $state(false);

	let qrCodeUrl = $state('');
	let backupCodes = $state<string[]>([]);
	let secret = $state('');

	async function handleEnableStart() {
		step = 'password';
		password = '';
		isDialogOpen = true;
	}

	async function handleVerifyPasswordAndEnable() {
		if (!password) return;
		isLoading = true;
		try {
			const res = await authClient.twoFactor.enable({
				password
			});

			if (res.error) {
				toast.error(res.error.message || 'Failed to start 2FA enablement');
				return;
			}

			if (res.data) {
				// @ts-ignore
				const uri = res.data.totpURI || res.data.uri;
				// @ts-ignore
				backupCodes = res.data.backupCodes;
				// @ts-ignore
				secret = res.data.totpSecret || res.data.secret;

				if (uri) {
					qrCodeUrl = await QRCode.toDataURL(uri);
					step = 'qr';
				} else {
					toast.error('Failed to generate 2FA data');
				}
			}
		} catch (e: any) {
			toast.error(e.message || 'Failed to enable 2FA');
		} finally {
			isLoading = false;
		}
	}

	async function handleVerifyTotp() {
		if (!totpCode) return;
		isLoading = true;
		try {
			 const res = await authClient.twoFactor.verifyTotp({
				 code: totpCode,
			 });

			 if (res.error) {
				 toast.error(res.error.message || 'Failed to verify code');
			 } else {
				 toast.success('2FA Enabled Successfully');
				 step = 'backup';
			 }
		} catch (e) {
			toast.error('Failed to verify code');
		} finally {
			isLoading = false;
		}
	}

	async function handleDisable() {
		const pwd = prompt('Enter password to disable 2FA');
		if (!pwd) return;

		isLoading = true;
		try {
			const res = await authClient.twoFactor.disable({
				password: pwd
			});
			if (res.error) {
				toast.error(res.error.message || 'Failed to disable 2FA');
			} else {
				toast.success('2FA Disabled');
			}
		} catch (e) {
			toast.error('Failed to disable');
		} finally {
			isLoading = false;
		}
	}

	function closeDialog() {
		isDialogOpen = false;
		step = 'password';
		password = '';
		totpCode = '';
	}
</script>

{#if activeUser}
<div class="flex flex-col gap-3 pb-6">
	<span class="text-xs text-surface-600-400">Two Factor Authentication</span>

	<div class="rounded-container border border-surface-300-700 p-4 flex items-center justify-between">
		<div class="flex items-center gap-4">
			 <div class="rounded-full bg-surface-200-800 p-2">
				<ShieldCheckIcon class="size-5" />
			</div>
			<div class="flex flex-col">
				<span class="text-sm font-medium">
					Two Factor Authentication
				</span>
				<span class="text-xs text-surface-600-400">
					{isEnabled ? 'Enabled' : 'Disabled'}
				</span>
			</div>
		</div>

		{#if isEnabled}
			 <button class="btn preset-filled-error-500" onclick={handleDisable} disabled={isLoading}>
				{#if isLoading}
					<Loader2Icon class="animate-spin size-4" />
				{:else}
					Disable
				{/if}
			</button>
		{:else}
			<button class="btn preset-filled-primary-500" onclick={handleEnableStart} disabled={isLoading}>
				Enable
			</button>
		{/if}
	</div>

	<Dialog.Root bind:open={isDialogOpen}>
		<Dialog.Content class="sm:max-w-md">
			<Dialog.Header>
				<Dialog.Title>Enable 2FA</Dialog.Title>
			</Dialog.Header>

			{#if step === 'password'}
				 <div class="flex flex-col gap-4 py-4">
					<p class="text-sm text-surface-600-400">Please enter your password to continue.</p>
					<input type="password" class="input" bind:value={password} placeholder="Password" />
				 </div>
				 <Dialog.Footer>
					<button class="btn preset-tonal" onclick={closeDialog}>Cancel</button>
					<button class="btn preset-filled-primary-500" onclick={handleVerifyPasswordAndEnable} disabled={isLoading || !password}>
						{isLoading ? 'Verifying...' : 'Continue'}
					</button>
				 </Dialog.Footer>

			{:else if step === 'qr'}
				<div class="flex flex-col gap-4 py-4 items-center">
					<p class="text-sm text-surface-600-400 text-center">Scan this QR code with your authenticator app.</p>
					{#if qrCodeUrl}
						<img src={qrCodeUrl} alt="2FA QR Code" class="size-48" />
					{/if}
					<div class="w-full">
						 <label for="manual-secret" class="label text-sm">Or enter code manually</label>
						 <div class="flex items-center gap-2">
							 <input id="manual-secret" type="text" class="input font-mono text-center" value={secret} readonly />
						 </div>
					</div>

					<div class="w-full pt-4">
						<label for="totp-code" class="label text-sm">Enter verification code</label>
						<input id="totp-code" type="text" class="input text-center text-lg tracking-widest" bind:value={totpCode} placeholder="000000" maxlength="6" />
					</div>
				</div>
				 <Dialog.Footer>
					<button class="btn preset-tonal" onclick={closeDialog}>Cancel</button>
					<button class="btn preset-filled-primary-500" onclick={handleVerifyTotp} disabled={isLoading || totpCode.length !== 6}>
						 {isLoading ? 'Verifying...' : 'Verify'}
					</button>
				 </Dialog.Footer>

			{:else if step === 'backup'}
				 <div class="flex flex-col gap-4 py-4">
					 <div class="flex items-center gap-2 text-success-500">
						 <ShieldCheckIcon class="size-6" />
						 <span class="font-medium">2FA Enabled!</span>
					 </div>
					 <p class="text-sm text-surface-600-400">
						 Store these backup codes safely. You can use them to login if you lose access to your authenticator app.
					 </p>
					 <div class="bg-surface-100-900 p-4 rounded-md grid grid-cols-2 gap-2 font-mono text-sm">
						 {#each backupCodes as code}
							 <span>{code}</span>
						 {/each}
					 </div>
				 </div>
				 <Dialog.Footer>
					<button class="btn preset-filled-primary-500" onclick={closeDialog}>Done</button>
				 </Dialog.Footer>
			{/if}
			<Dialog.CloseX />
		</Dialog.Content>
	</Dialog.Root>
</div>
{/if}
