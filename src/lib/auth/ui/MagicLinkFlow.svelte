<script lang="ts">
	// Svelte
	import { toast } from 'svelte-sonner';

	// API
	import { useConvexClient } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { authClient } from '$lib/auth/api/auth-client';

	interface MagicLinkFlowProps {
		email: string;
		onBack: () => void;
		submitting: boolean;
		onSubmittingChange: (submitting: boolean) => void;
		onModeChange?: (mode: 'login' | 'register') => void;
		callbackURL?: string;
		onLinkSent?: () => void;
		onAutoSendChange?: (pending: boolean) => void;
	}

	let {
		email,
		onBack,
		submitting,
		onSubmittingChange,
		onModeChange,
		callbackURL = '/',
		onLinkSent,
		onAutoSendChange
	}: MagicLinkFlowProps = $props();

	const client = useConvexClient();
	let name = $state('');
	let linkSent = $state(false);
	let mode = $state<'login' | 'register'>('login');
	let emailChecked = $state(false);
	let linkSentRef = { current: false };

	// Check email availability and send magic link when component mounts
	$effect(() => {
		// Prevent multiple checks and magic link sends
		if (linkSentRef.current || emailChecked) return;
		linkSentRef.current = true;

		const checkEmailAndSendMagicLink = async () => {
			onSubmittingChange(true);
			onAutoSendChange?.(true);

			try {
				// First, validate email format (but don't reveal existence)
				const emailData = await client.action(api.users.actions.checkEmailAvailabilityAndValidity, {
					email
				});
				if (!emailData.valid) {
					toast.error(emailData.reason || 'Please enter a valid email address.');
					onSubmittingChange(false);
					onAutoSendChange?.(false);
					// Reset refs so user can go back and correct the email
					linkSentRef.current = false;
					emailChecked = false;
					return;
				}
				// Default to login mode to prevent enumeration
				mode = 'login';
				emailChecked = true;

				// For magic links, we don't auto-send anymore to prevent enumeration
				// (as auto-sending only for existing users would reveal existence)
				onSubmittingChange(false);
				onAutoSendChange?.(false);
			} catch (error) {
				console.error('Email validation error:', error);
				toast.error('Failed to validate email. Please try again.');
				onSubmittingChange(false);
				// Reset the refs on error so user can retry
				linkSentRef.current = false;
				emailChecked = false;
				onAutoSendChange?.(false);
			}
		};

		checkEmailAndSendMagicLink();
	});

	/**
	 * Handles sending magic link for new users
	 */
	async function handleSendMagicLink(): Promise<void> {
		onSubmittingChange(true);

		try {
			await authClient.signIn.magicLink(
				{
					email,
					name: mode === 'register' ? name : undefined,
					callbackURL,
					newUserCallbackURL: callbackURL,
					errorCallbackURL: '/signin?error=magic-link-failed'
				},
				{
					onSuccess: () => {
						linkSent = true;
						onSubmittingChange(false);
						toast.success('Magic link sent to your email!');
					},
					onError: (ctx) => {
						console.error('Magic link send error:', ctx.error);
						toast.error(ctx.error.message || 'Failed to send magic link. Please try again.');
						onSubmittingChange(false);
					}
				}
			);
		} catch (error) {
			console.error('Magic link error:', error);
			toast.error('Failed to send magic link. Please try again.');
			onSubmittingChange(false);
		}
	}

	/**
	 * Toggles between login and register mode
	 */
	function toggleMode(): void {
		mode = mode === 'login' ? 'register' : 'login';
		onModeChange?.(mode);
	}

	/**
	 * Handles form submission
	 */
	function handleSubmit(event: Event): void {
		event.preventDefault();
		if (!linkSent && emailChecked) {
			handleSendMagicLink();
		}
	}
</script>

<form onsubmit={handleSubmit} autocomplete="off" class="flex flex-col gap-4">
	<div class="flex flex-col gap-2">
		<label class="label" for="email">Email</label>
		<input
			id="email"
			type="email"
			value={email}
			disabled
			class="preset-filled-surface-200 input cursor-not-allowed opacity-60"
		/>
	</div>

	{#if mode === 'register' && emailChecked}
		<div class="flex flex-col">
			<label class="label" for="name">Full Name</label>
			<input
				id="name"
				type="text"
				bind:value={name}
				class="preset-filled-surface-200 input"
				placeholder="Enter your full name"
				autocomplete="name"
				required
				disabled={submitting || linkSent}
			/>
		</div>
	{/if}

	{#if emailChecked && !linkSent}
		<button
			type="submit"
			class="btn w-full preset-filled"
			disabled={submitting || (mode === 'register' && !name.trim())}
		>
			{#if submitting}
				<div class="flex items-center gap-2">
					<div
						class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
					></div>
					Sending...
				</div>
			{:else}
				{mode === 'register' ? 'Create Account & Send Link' : 'Send Magic Link'}
			{/if}
		</button>
	{/if}

	{#if !emailChecked}
		<div class="flex items-center justify-center py-4">
			<div class="flex items-center gap-2">
				<div
					class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
				></div>
				<span class="text-sm text-surface-600-400">Checking email...</span>
			</div>
		</div>
	{/if}

	<div class="flex flex-col gap-2 pt-2">
		{#if emailChecked && !linkSent}
			<button type="button" class="btn text-sm" onclick={toggleMode} disabled={submitting}>
				{mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
			</button>
		{/if}

		<button type="button" class="btn text-sm" onclick={onBack} disabled={submitting}>
			Use a different email
		</button>
	</div>
</form>
