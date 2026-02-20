<script lang="ts">
	import { useQuery, useConvexClient } from 'convex-svelte';
	import { api } from '$convex/_generated/api';
	import { toast } from 'svelte-sonner';
	import Loader2Icon from '@lucide/svelte/icons/loader-2';

	// Validations
	import { checkoutSessionSchema } from '$lib/validations';

	let billingCycle = $state<'month' | 'year'>('month');
	const productsQuery = useQuery(api.products.listActiveProducts, {});
	const client = useConvexClient();

	let isProcessing = $state<string | null>(null);

		const subscriptionQuery = useQuery(api.organizations.queries.getActiveOrganization, {});
		const orgId = $derived((subscriptionQuery.data as any)?.id || (subscriptionQuery.data as any)?._id);
	
				// We need a way to get the subscription for the active org
	
				// The component provides stripe.public.getSubscriptionByOrgId
	
				const activeSubscriptionQuery = useQuery(api.billing.getActiveSubscription, () =>
	
					orgId ? { orgId } : 'skip'
	
				);
	
			
	
		
		async function handleUpgrade(priceId: string) {
		// Validate price ID format before submitting
		const validationResult = checkoutSessionSchema.safeParse({ priceId });
		
		if (!validationResult.success) {
			const errorMessage = validationResult.error.issues[0]?.message || 'Invalid price ID';
			toast.error(errorMessage);
			return;
		}

		isProcessing = priceId;
		try {
			const { url } = await client.action(api.billing.createCheckoutSession, { priceId });
			if (url) {
				window.location.href = url;
			} else {
				throw new Error('Failed to create checkout session');
			}
		} catch (err: any) {
			toast.error(`Error: ${err.message}`);
			isProcessing = null;
		}
	}

	const filteredProducts = $derived(
		productsQuery.data?.map((product: any) => {
			const price = product.prices.find(
				(p: any) => p.type === 'recurring' && p.interval === (billingCycle === 'month' ? 'month' : 'year')
			) || product.prices[0];
			return { ...product, activePrice: price };
		}) || []
	);
</script>

<div class="w-full flex-1 animate-fade-in-out overflow-y-auto">
	<div class="mx-auto flex max-w-[1024px] flex-col gap-8 px-8 py-10">
		<!-- PageHeading -->
		<div class="flex flex-wrap items-end justify-between gap-4">
			<div class="flex flex-col gap-2">
				<h2 class="text-4xl leading-tight font-black tracking-tight text-slate-900 dark:text-white">
					Plan Selection
				</h2>
				<p class="text-lg font-normal text-slate-500 dark:text-[#9da6b9]">
					Choose the best plan for your team's growth and scale.
				</p>
			</div>
			<button
				class="flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-4 text-sm font-bold text-slate-900 transition-all hover:bg-slate-200 dark:border-transparent dark:bg-[#282e39] dark:text-white dark:hover:bg-[#323946]"
			>
				<span class="material-symbols-outlined text-xl">history</span>
				<span>Billing History</span>
			</button>
		</div>
		<!-- SegmentedButtons -->
		<div class="flex justify-center">
			<div
				class="inline-flex h-12 items-center rounded-xl border border-slate-200 bg-slate-100 p-1.5 dark:border-slate-800 dark:bg-[#1c1f27]"
			>
				<label
					class="relative flex h-full cursor-pointer items-center justify-center rounded-lg px-6 transition-all {billingCycle ===
					'month'
						? 'bg-white text-slate-900 shadow-sm dark:bg-[#282e39] dark:text-white'
						: 'text-slate-500 dark:text-[#9da6b9]'} text-sm font-bold"
				>
					<span class="truncate">Monthly</span>
					<input
						class="sr-only"
						name="billing-cycle"
						type="radio"
						value="month"
						bind:group={billingCycle}
					/>
				</label>
				<label
					class="relative flex h-full cursor-pointer items-center justify-center rounded-lg px-6 transition-all {billingCycle ===
					'year'
						? 'bg-white text-slate-900 shadow-sm dark:bg-[#282e39] dark:text-white'
						: 'text-slate-500 dark:text-[#9da6b9]'} text-sm font-bold"
				>
					<div class="flex items-center gap-2">
						<span class="truncate">Annual</span>
						<span
							class="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-black tracking-wider text-primary uppercase"
							>2 months free</span
						>
					</div>
					<input
						class="sr-only"
						name="billing-cycle"
						type="radio"
						value="year"
						bind:group={billingCycle}
					/>
				</label>
			</div>
		</div>

		{#if activeSubscriptionQuery.data}
			{@const sub = activeSubscriptionQuery.data}
			<div class="rounded-2xl border border-primary/20 bg-primary/5 p-6 dark:border-primary/30">
				<div class="flex items-center justify-between">
					<div class="flex flex-col gap-1">
						<span class="text-xs font-bold text-primary uppercase tracking-widest">Active Subscription</span>
						<h3 class="text-xl font-bold text-slate-900 dark:text-white">
							{sub.productName || filteredProducts.find((p: any) => p.prices.some((pr: any) => pr.stripePriceId === sub.priceId))?.name || 'Current Plan'}
						</h3>
						<p class="text-sm text-slate-500 dark:text-[#9da6b9]">
							Next billing date: {new Date(sub.currentPeriodEnd * 1000).toLocaleDateString()}
						</p>
					</div>
					<div class="flex items-center gap-3">
						<span class="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-500 uppercase tracking-tighter border border-emerald-500/20">
							{sub.status}
						</span>
					</div>
				</div>
			</div>
		{/if}

		{#if productsQuery.isLoading}
			<div class="flex h-64 items-center justify-center">
				<Loader2Icon class="h-8 w-8 animate-spin text-primary" />
			</div>
		{:else if filteredProducts.length === 0}
			<div class="rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center dark:border-slate-800">
				<p class="text-slate-500">No products available at the moment.</p>
			</div>
		{:else}
			<!-- PricingCards -->
			<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each filteredProducts as product (product.stripeProductId)}
					{@const price = product.activePrice}
					{@const isActive = (activeSubscriptionQuery.data?.status === 'active' || activeSubscriptionQuery.data?.status === 'trialing') && product.prices.some((p: any) => p.stripePriceId === activeSubscriptionQuery.data?.priceId)}
					<div
						class="flex flex-col gap-6 rounded-2xl border {isActive ? 'border-primary border-2' : 'border-slate-200'} bg-white p-8 transition-all hover:border-slate-300 dark:border-slate-800 dark:bg-[#1c1f27] dark:hover:border-slate-700"
					>
						{#if isActive}
							<div class="inline-flex self-start rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold text-primary uppercase tracking-wider">
								Current Plan
							</div>
						{/if}
						<div class="flex flex-col gap-2">
							<h3 class="text-lg font-bold text-slate-900 dark:text-white">{product.name}</h3>
							<div class="flex items-baseline gap-1">
								<span class="text-4xl font-black tracking-tight text-slate-900 dark:text-white">
									{(price.unitAmount / 100).toLocaleString('en-US', {
										style: 'currency',
										currency: price.currency,
										maximumFractionDigits: 0
									})}
								</span>
								<span class="text-base font-medium text-slate-500 dark:text-[#9da6b9]">/{price.interval || 'one-time'}</span>
							</div>
							<p class="text-sm text-slate-500 dark:text-[#9da6b9]">
								{product.description || 'Perfect for growing teams.'}
							</p>
						</div>
						
						{#if isActive}
							<button
								disabled
								class="h-12 w-full rounded-xl bg-slate-100 font-bold text-slate-400 dark:bg-slate-800 dark:text-slate-500"
							>
								Currently Active
							</button>
						{:else}
							<button
								onclick={() => handleUpgrade(price.stripePriceId)}
								disabled={isProcessing !== null}
								class="h-12 w-full rounded-xl bg-primary font-bold text-white shadow-lg shadow-primary/30 transition-all hover:bg-emerald-600 disabled:opacity-50"
							>
								{#if isProcessing === price.stripePriceId}
									<Loader2Icon class="mx-auto h-5 w-5 animate-spin" />
								{:else}
									{activeSubscriptionQuery.data ? 'Switch Plan' : 'Get Started'}
								{/if}
							</button>
						{/if}

						<div class="space-y-4 pt-2">
							<div class="flex items-start gap-3">
								<span class="material-symbols-outlined text-xl text-primary">check_circle</span>
								<span class="text-sm font-medium text-slate-600 dark:text-slate-300">Full platform access</span>
							</div>
							<div class="flex items-start gap-3">
								<span class="material-symbols-outlined text-xl text-primary">check_circle</span>
								<span class="text-sm font-medium text-slate-600 dark:text-slate-300">Priority support</span>
							</div>
						</div>
					</div>
				{/each}
			</div>
		{/if}
		<!-- SectionHeader: FAQ -->
		<div class="mt-12">
			<h3
				class="mb-6 border-b border-slate-200 pb-4 text-2xl font-black tracking-tight text-slate-900 dark:border-slate-800 dark:text-white"
			>
				Frequently Asked Questions
			</h3>
			<div class="grid grid-cols-1 gap-8 md:grid-cols-2">
				<div>
					<h4 class="mb-2 font-bold text-slate-900 dark:text-white">Can I change plans later?</h4>
					<p class="text-sm text-slate-500 dark:text-[#9da6b9]">
						Yes, you can upgrade or downgrade your plan at any time. If you upgrade, the change is
						immediate and pro-rated.
					</p>
				</div>
				<div>
					<h4 class="mb-2 font-bold text-slate-900 dark:text-white">
						What happens when I add more seats?
					</h4>
					<p class="text-sm text-slate-500 dark:text-[#9da6b9]">
						You'll be billed for additional seats at your current plan's rate. You can manage seat
						limits in the Team tab.
					</p>
				</div>
				<div>
					<h4 class="mb-2 font-bold text-slate-900 dark:text-white">Is there a free trial?</h4>
					<p class="text-sm text-slate-500 dark:text-[#9da6b9]">
						Every new tenant gets 14 days of Pro features to explore the full capabilities of our
						platform.
					</p>
				</div>
				<div>
					<h4 class="mb-2 font-bold text-slate-900 dark:text-white">Is my data secure?</h4>
					<p class="text-sm text-slate-500 dark:text-[#9da6b9]">
						We use bank-level encryption and secure Stripe processing to ensure your data and
						payments are always protected.
					</p>
				</div>
			</div>
		</div>
		<!-- Trust Footer -->
		<div
			class="mt-6 flex items-center justify-center gap-6 border-t border-slate-200 py-10 opacity-60 grayscale dark:border-slate-800"
		>
			<div class="flex items-center gap-2">
				<span class="material-symbols-outlined">verified_user</span>
				<span class="text-xs font-bold tracking-widest uppercase">PCI Compliant</span>
			</div>
			<div class="flex items-center gap-2">
				<span class="material-symbols-outlined">encrypted</span>
				<span class="text-xs font-bold tracking-widest uppercase">256-bit Encryption</span>
			</div>
			<div class="flex items-center gap-2">
				<span class="material-symbols-outlined">account_balance</span>
				<span class="text-xs font-bold tracking-widest uppercase">Secure Stripe Checkout</span>
			</div>
		</div>
	</div>
</div>
