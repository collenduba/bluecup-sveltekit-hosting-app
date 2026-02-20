<script lang="ts">
	// Svelte
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	// Auth
	import { authClient } from '$lib/auth/api/auth-client';
	import { useConvexClient } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { useAuth } from '@mmailaender/convex-better-auth-svelte/svelte';

	// Icons
	import CheckCircle2Icon from '@lucide/svelte/icons/check-circle-2';
	import TriangleAlertIcon from '@lucide/svelte/icons/triangle-alert';
	import Loader2Icon from '@lucide/svelte/icons/loader-2';
	import LogInIcon from '@lucide/svelte/icons/log-in';

	// Get invitationId from page params
	let invitationId = $derived(page.params.invitationId);

	// Reactive state using runes
	let isLoading = $state(true);
	let accepted = $state(false);
	let error = $state<string | null>(null);

	const client = useConvexClient();
	const auth = useAuth();

	// Function to accept invitation
	async function acceptInvitation(id: string) {
		if (!auth.isAuthenticated) {
			isLoading = false;
			return;
		}

		try {
			isLoading = true;
			error = null;
			// Use Convex action
			const result = await client.action(api.organizations.invitations.mutations.acceptInvitation, {
				invitationId: id
			});

			// Better Auth returns { invitation, member, ... } structure on success
			const orgId = result?.invitation?.organizationId;

			if (!orgId) {
				throw new Error('Invalid invitation response');
			}

			accepted = true;
			// Small delay to show success state
			setTimeout(() => {
				goto(resolve('/'));
			}, 1500);
		} catch (err) {
			if (err instanceof Error) {
				error = err.message;
			} else {
				error = 'An unknown error occurred';
			}
		} finally {
			isLoading = false;
		}
	}

	// Effect to handle invitation acceptance
	onMount(() => {
		if (invitationId && auth.isAuthenticated) {
			acceptInvitation(invitationId);
		} else {
			isLoading = false;
		}
	});
</script>

<div class="flex min-h-dvh items-center justify-center p-6">
	<div class="card w-full max-w-md p-8 text-center shadow-xl">
		{#if !invitationId}
			<div class="flex flex-col items-center gap-4 text-danger">
				<TriangleAlertIcon class="size-12" />
				<h1 class="text-xl font-bold">Invalid Invite Link</h1>
				<p class="text-sm opacity-80">This invitation link appears to be broken or malformed.</p>
				<a class="btn preset-tonal w-full mt-4" href={resolve('/')}>Go to Home</a>
			</div>
		{:else if !auth.isAuthenticated}
			<div class="flex flex-col items-center gap-4">
				<LogInIcon class="size-12 text-primary" />
				<h1 class="text-xl font-bold">You're Invited!</h1>
				<p class="text-sm opacity-80">
					Please sign in or create an account to accept this invitation.
				</p>
				<div class="flex flex-col gap-2 w-full mt-4">
					<a
						class="btn preset-filled-primary-500 w-full"
						href={resolve(`/signin?callbackURL=${encodeURIComponent(page.url.pathname)}`)}
					>
						Sign In to Accept
					</a>
					<a class="btn preset-tonal w-full" href={resolve('/')}>Cancel</a>
				</div>
			</div>
		{:else if isLoading}
			<div class="flex flex-col items-center gap-4">
				<Loader2Icon class="size-12 animate-spin text-primary" />
				<h1 class="text-xl font-bold">Joining Organization...</h1>
				<p class="text-sm opacity-60">We're adding you to the team. Please wait.</p>
			</div>
		{:else if accepted}
			<div class="flex flex-col items-center gap-4 text-success">
				<CheckCircle2Icon class="size-12" />
				<h1 class="text-xl font-bold">Welcome Aboard!</h1>
				<p class="text-sm opacity-80">Invitation accepted. Redirecting you now...</p>
			</div>
		{:else if error}
			<div class="flex flex-col items-center gap-4 text-danger">
				<TriangleAlertIcon class="size-12" />
				<h1 class="text-xl font-bold">Acceptance Failed</h1>
				<p class="text-sm opacity-80">{error}</p>
				<div class="flex flex-col gap-2 w-full mt-4">
					<button class="btn preset-filled-primary-500 w-full" onclick={() => acceptInvitation(invitationId)}>
						Try Again
					</button>
					<a class="btn preset-tonal w-full" href={resolve('/')}>Go to Home</a>
				</div>
			</div>
		{/if}
	</div>
</div>
