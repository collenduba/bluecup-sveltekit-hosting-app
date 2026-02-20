<script lang="ts">
	import { onMount } from 'svelte';
	import { toast } from 'svelte-sonner';
	import { authClient } from '$lib/auth/api/auth-client';
	import LaptopIcon from '@lucide/svelte/icons/laptop';
	import TrashIcon from '@lucide/svelte/icons/trash-2';
	import { UAParser } from 'ua-parser-js';

    // Use any for sessions to avoid type mismatch with stale inference
	let sessions = $state<any[]>([]);
	let loading = $state(true);

	onMount(async () => {
		try {
			const res = await authClient.listSessions();
			if (res.data) {
				sessions = res.data;
			}
		} catch (e) {
			console.error(e);
			toast.error('Failed to load sessions');
		} finally {
			loading = false;
		}
	});

	async function revokeSession(token: string) {
		try {
			const res = await authClient.revokeSession({ token });
			if (res.error) {
				toast.error(res.error.message || 'Failed to revoke session');
			} else {
				toast.success('Session revoked');
				sessions = sessions.filter((s) => s.token !== token);
			}
		} catch (e) {
			toast.error('An error occurred');
		}
	}

    function formatDate(date: Date) {
        return new Date(date).toLocaleDateString() + ' ' + new Date(date).toLocaleTimeString();
    }

	function getDeviceInfo(userAgent?: string | null) {
		if (!userAgent) return 'Unknown Device';
		const parser = new UAParser(userAgent);
		const browser = parser.getBrowser();
		const os = parser.getOS();
		const device = parser.getDevice();

		let name = '';
		if (device.model) name += `${device.vendor || ''} ${device.model} `;
		if (os.name) name += `${os.name} `;
		if (browser.name) name += `(${browser.name})`;

		return name.trim() || 'Unknown Device';
	}
</script>

<div class="flex flex-col gap-3 pb-6">
	<span class="text-xs text-surface-600-400">Active Sessions</span>

	{#if loading}
		<div class="animate-pulse space-y-3">
			<div class="h-16 w-full rounded-container bg-surface-200-800"></div>
			<div class="h-16 w-full rounded-container bg-surface-200-800"></div>
		</div>
	{:else if sessions.length === 0}
		<p class="text-sm text-surface-600-400">No active sessions found.</p>
	{:else}
		<div class="flex flex-col gap-3">
			{#each sessions as session (session.id)}
				<div class="flex items-center justify-between rounded-container border border-surface-300-700 p-4">
					<div class="flex items-center gap-4">
						<div class="rounded-full bg-surface-200-800 p-2">
							<LaptopIcon class="size-5" />
						</div>
						<div class="flex flex-col">
							<span class="text-sm font-medium">
                                {getDeviceInfo(session.userAgent)}
                                {#if session.ipAddress}
                                    <span class="text-surface-600-400 text-xs ml-1">({session.ipAddress})</span>
                                {/if}
                            </span>
							<span class="text-xs text-surface-600-400">
								Expires: {formatDate(session.expiresAt)}
							</span>
						</div>
					</div>
					<button
						class="btn-icon preset-filled-surface-200-800 hover:bg-error-500 hover:text-white"
						onclick={() => revokeSession(session.token)}
						aria-label="Revoke session"
					>
						<TrashIcon class="size-4" />
					</button>
				</div>
			{/each}
		</div>
	{/if}
</div>
