<script>
	let tenantName = "acme-corp";
	let isMenuOpen = false;

	const features = [
		{
			title: "Custom Subdomains",
			desc: "Give every customer their own unique space at {tenant}.your-saas.com.",
			icon: "M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 21 12c0 1.03-.13 2.032-.374 2.988m-15.312-7.406A11.95 11.95 0 0 0 3 12c0 1.03.13 2.032.374 2.988"
		},
		{
			title: "Data Isolation",
			desc: "Enterprise-grade security where tenant data never touches another's.",
			icon: "M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
		},
		{
			title: "Team Management",
			desc: "Granular RBAC roles for admins, editors, and viewers within each organization.",
			icon: "M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
		}
	];
</script>

<div class="bg-white text-slate-900 font-sans antialiased">
	<!-- Navigation -->
	<nav class="sticky top-0 z-50 bg-glass-surface-md/90 backdrop-blur-md border-b border-glass-border-light dark:border-glass-border-dark">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between h-16 items-center">
				<div class="flex items-center gap-2">
					<div class="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-glass-md">
						<span class="text-white font-bold">S</span>
					</div>
					<span class="text-xl font-bold tracking-tight">StackSaaS</span>
				</div>

				<!-- Desktop Nav -->
				<div class="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600 dark:text-slate-300">
					<a href="#features" class="hover:text-indigo-600 transition">Features</a>
					<a href="#pricing" class="hover:text-indigo-600 transition">Pricing</a>
					<a href="/login" class="hover:text-indigo-600 transition">Sign In</a>
					<a
						href="/signup"
						class="bg-indigo-600 text-white px-5 py-2.5 rounded-full hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30"
					>
						Get Started
					</a>
				</div>

				<!-- Mobile Menu Button -->
				<div class="md:hidden">
					<button
						on:click={() => (isMenuOpen = !isMenuOpen)}
						class="text-slate-600 dark:text-slate-300 hover:bg-glass-surface-sm dark:hover:bg-glass-surface-sm-dark rounded-lg p-2 transition-all duration-200"
						aria-label="Toggle mobile menu"
					>
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
							/>
						</svg>
					</button>
				</div>
			</div>
		</div>
	</nav>

	<!-- Hero Section -->
	<section class="relative pt-20 pb-32 overflow-hidden">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="text-center">
				<span
					class="inline-block py-1 px-3 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold tracking-widest uppercase mb-4"
				>
					Multi-tenant Infrastructure Included
				</span>
				<h1 class="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">
					Scale your SaaS <br />
					<span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
						without the headache.
					</span>
				</h1>
				<p class="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
					The ultimate foundation for multi-tenant applications. Isolated databases, custom
					subdomains, and enterprise-ready team management out of the box.
				</p>

				<!-- Interactive Domain Preview -->
				<div class="max-w-md mx-auto mb-12 bg-glass-surface-xs dark:bg-glass-surface-xs-dark backdrop-blur-sm p-2 rounded-2xl border border-glass-border-light dark:border-glass-border-dark shadow-glass-sm flex items-center">
					<div class="bg-glass-surface-sm dark:bg-glass-surface-sm-dark flex-1 flex items-center px-4 py-3 rounded-xl border border-glass-border-light dark:border-glass-border-dark">
						<input
							type="text"
							bind:value={tenantName}
							class="w-full focus:outline-none text-indigo-600 dark:text-indigo-400 font-medium bg-transparent"
						/>
						<span class="text-slate-400 dark:text-slate-500">.stacksaas.com</span>
					</div>
					<button class="ml-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition shadow-glass-md hover:shadow-glass-lg">
						Claim
					</button>
				</div>
			</div>

			<!-- Dashboard Preview Image -->
			<div class="relative mt-12 mx-auto max-w-5xl">
				<div class="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-fuchsia-500 rounded-2xl blur opacity-20"></div>
				<div class="relative bg-glass-surface-md dark:bg-glass-surface-md-dark backdrop-blur-md border border-glass-border-light dark:border-glass-border-dark rounded-2xl shadow-2xl overflow-hidden">
					<div class="bg-glass-surface-xs dark:bg-glass-surface-xs-dark backdrop-blur-sm border-b border-glass-border-light dark:border-glass-border-dark px-4 py-3 flex items-center gap-2">
						<div class="flex gap-1.5">
							<div class="w-3 h-3 rounded-full bg-red-400"></div>
							<div class="w-3 h-3 rounded-full bg-amber-400"></div>
							<div class="w-3 h-3 rounded-full bg-emerald-400"></div>
						</div>
						<div class="mx-auto bg-glass-surface-sm dark:bg-glass-surface-sm-dark rounded-md px-10 py-1 text-[10px] text-slate-500 font-mono border border-glass-border-light dark:border-glass-border-dark">
							https://{tenantName}.stacksaas.com/dashboard
						</div>
					</div>
					<div class="h-[400px] bg-glass-surface-xs dark:bg-glass-surface-xs-dark backdrop-blur-sm p-8">
						<!-- Mock UI -->
						<div class="grid grid-cols-3 gap-6">
							<div class="h-32 bg-glass-surface-md dark:bg-glass-surface-md-dark rounded-xl border border-glass-border-light dark:border-glass-border-dark shadow-glass-sm"></div>
							<div class="h-32 bg-glass-surface-md dark:bg-glass-surface-md-dark rounded-xl border border-glass-border-light dark:border-glass-border-dark shadow-glass-sm"></div>
							<div class="h-32 bg-glass-surface-md dark:bg-glass-surface-md-dark rounded-xl border border-glass-border-light dark:border-glass-border-dark shadow-glass-sm"></div>
							<div class="col-span-2 h-48 bg-glass-surface-md dark:bg-glass-surface-md-dark rounded-xl border border-glass-border-light dark:border-glass-border-dark shadow-glass-sm"></div>
							<div class="h-48 bg-glass-surface-md dark:bg-glass-surface-md-dark rounded-xl border border-glass-border-light dark:border-glass-border-dark shadow-glass-sm"></div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Features Section -->
	<section id="features" class="py-24 bg-slate-50 dark:bg-slate-900">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="mb-16 text-center">
				<h2 class="text-3xl font-bold text-slate-900 dark:text-white">Built for Multi-Tenancy</h2>
				<p class="text-slate-600 dark:text-slate-300 mt-4">Everything you need to manage thousands of customers.</p>
			</div>
			<div class="grid md:grid-cols-3 gap-12">
				{#each features as feature}
					<div class="bg-glass-surface-md dark:bg-glass-surface-md-dark backdrop-blur-md p-8 rounded-2xl border border-glass-border-light dark:border-glass-border-dark shadow-glass-sm hover:shadow-glass-lg transition-all duration-300">
						<div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center mb-6 shadow-glass-xs">
							<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={feature.icon} />
							</svg>
						</div>
						<h3 class="text-xl font-bold mb-3 text-slate-900 dark:text-white">{feature.title}</h3>
						<p class="text-slate-600 dark:text-slate-300 leading-relaxed">
							{feature.desc.replace('{tenant}', tenantName)}
						</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Pricing Section -->
	<section id="pricing" class="py-24">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="text-center mb-16">
				<h2 class="text-4xl font-bold tracking-tight">Simple, scalable pricing</h2>
			</div>

			<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
				<!-- Basic -->
				<div class="p-8 border border-slate-200 rounded-3xl flex flex-col">
					<h3 class="font-bold text-lg">Starter</h3>
					<div class="mt-4 flex items-baseline gap-1">
						<span class="text-4xl font-bold">$29</span>
						<span class="text-slate-500">/mo</span>
					</div>
					<p class="mt-4 text-slate-600 text-sm">Perfect for small teams and startups.</p>
					<ul class="mt-8 space-y-4 flex-1">
						<li class="flex items-center gap-3 text-sm text-slate-600">
							<svg class="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"/></svg>
							Up to 5 Tenants
						</li>
						<li class="flex items-center gap-3 text-sm text-slate-600">
							<svg class="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"/></svg>
							Shared Database
						</li>
					</ul>
					<button class="mt-8 w-full py-3 px-4 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 transition">Get started</button>
				</div>

				<!-- Pro -->
				<div class="p-8 border-2 border-indigo-600 rounded-3xl flex flex-col relative shadow-2xl shadow-indigo-100">
					<div class="absolute top-0 right-8 -translate-y-1/2 bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Most Popular</div>
					<h3 class="font-bold text-lg">Growth</h3>
					<div class="mt-4 flex items-baseline gap-1">
						<span class="text-4xl font-bold">$99</span>
						<span class="text-slate-500">/mo</span>
					</div>
					<p class="mt-4 text-slate-600 text-sm">For scaling businesses with heavy traffic.</p>
					<ul class="mt-8 space-y-4 flex-1">
						<li class="flex items-center gap-3 text-sm text-slate-600">
							<svg class="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"/></svg>
							Unlimited Tenants
						</li>
						<li class="flex items-center gap-3 text-sm text-slate-600">
							<svg class="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"/></svg>
							Custom Domain Support
						</li>
						<li class="flex items-center gap-3 text-sm text-slate-600">
							<svg class="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"/></svg>
							Advanced RBAC
						</li>
					</ul>
					<button class="mt-8 w-full py-3 px-4 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">Start free trial</button>
				</div>

				<!-- Enterprise -->
				<div class="p-8 border border-slate-200 rounded-3xl flex flex-col">
					<h3 class="font-bold text-lg">Enterprise</h3>
					<div class="mt-4 flex items-baseline gap-1">
						<span class="text-4xl font-bold">Custom</span>
					</div>
					<p class="mt-4 text-slate-600 text-sm">Dedicated infrastructure for your high-security needs.</p>
					<ul class="mt-8 space-y-4 flex-1">
						<li class="flex items-center gap-3 text-sm text-slate-600">
							<svg class="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"/></svg>
							DB-per-tenant isolation
						</li>
						<li class="flex items-center gap-3 text-sm text-slate-600">
							<svg class="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"/></svg>
							SSO / SAML Auth
						</li>
					</ul>
					<button class="mt-8 w-full py-3 px-4 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 transition">Contact sales</button>
				</div>
			</div>
		</div>
	</section>

	<!-- Footer -->
	<footer class="bg-slate-900 text-slate-400 py-12">
		<div class="max-w-7xl mx-auto px-4 text-center">
			<div class="flex items-center justify-center gap-2 mb-6">
				<div class="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
					<span class="text-white text-xs font-bold">S</span>
				</div>
				<span class="text-white font-bold tracking-tight">StackSaaS</span>
			</div>
			<p class="text-sm">© 2024 StackSaaS Inc. Built with SvelteKit & Tailwind.</p>
		</div>
	</footer>
</div>

<style>
	:global(html) {
		scroll-behavior: smooth;
	}
</style>