<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div>
	<div class="mb-8 flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold text-slate-900 dark:text-white">Organization Settings</h1>
			<p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
				Manage your organization's general information and branding.
			</p>
		</div>
	</div>
	<div class="flex flex-col gap-8">
		<section
			class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
		>
			<div class="border-b border-slate-200 p-6 dark:border-slate-800">
				<h3 class="text-lg font-bold dark:text-white">General Information</h3>
				<p class="text-sm text-slate-500 dark:text-slate-400">
					Basic details about your workspace identity.
				</p>
			</div>
			<div class="flex flex-col gap-6 p-6">
				<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
					<div class="flex flex-col gap-2">
						<label class="text-sm font-semibold text-slate-700 dark:text-slate-300"
							>Workspace Name</label
						>
						<input
							class="rounded-lg border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-800/50 dark:text-white"
							type="text"
							value="Acme Corp"
						/>
					</div>
					<div class="flex flex-col gap-2">
						<label class="text-sm font-semibold text-slate-700 dark:text-slate-300"
							>Workspace URL</label
						>
						<div class="flex">
							<span
								class="inline-flex items-center rounded-l-lg border border-r-0 border-slate-200 bg-slate-100 px-3 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800"
								>app.saas.com/</span
							>
							<input
								class="flex-1 rounded-r-lg border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-800/50 dark:text-white"
								type="text"
								value="acme-corp"
							/>
						</div>
					</div>
				</div>
				<div class="flex flex-col gap-2">
					<label class="text-sm font-semibold text-slate-700 dark:text-slate-300"
						>Custom Domain</label
					>
					<div class="flex gap-2">
						<input
							class="flex-1 rounded-lg border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-800/50 dark:text-white"
							placeholder="e.g. dashboard.acmecorp.com"
							type="text"
						/>
						<button
							class="rounded-lg bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
							>Verify</button
						>
					</div>
					<p class="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
						<span class="material-symbols-outlined text-sm text-amber-500">info</span>
						DNS records must be configured to point to our servers.
					</p>
				</div>
			</div>
		</section>
		<section
			class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
		>
			<div class="border-b border-slate-200 p-6 dark:border-slate-800">
				<h3 class="text-lg font-bold dark:text-white">Branding</h3>
				<p class="text-sm text-slate-500 dark:text-slate-400">
					Customize the appearance for your organization's members.
				</p>
			</div>
			<div class="p-6">
				<div class="flex flex-col items-start gap-8 md:flex-row">
					<div class="flex flex-col gap-4">
						<label class="text-sm font-semibold text-slate-700 dark:text-slate-300"
							>Organization Logo</label
						>
						<div class="group relative">
							<div
								class="flex size-32 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
							>
								<div
									class="flex size-12 items-center justify-center rounded-lg bg-primary text-white"
								>
									<span class="material-symbols-outlined text-2xl">layers</span>
								</div>
							</div>
							<button
								class="absolute -right-2 -bottom-2 flex size-8 items-center justify-center rounded-full border border-slate-200 bg-white shadow-md transition-colors hover:text-primary dark:border-slate-600 dark:bg-slate-700"
							>
								<span class="material-symbols-outlined text-lg">edit</span>
							</button>
						</div>
					</div>
					<div class="flex w-full flex-1 flex-col gap-4">
						<div
							class="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 p-6 text-center transition-colors hover:border-primary/50 dark:border-slate-800"
						>
							<span class="material-symbols-outlined text-3xl text-slate-400">upload_file</span>
							<div class="text-sm">
								<span class="font-bold text-primary">Click to upload</span>
								<span class="text-slate-500"> or drag and drop</span>
							</div>
							<p class="text-xs text-slate-400">PNG, JPG or SVG (max. 800x400px)</p>
						</div>
						<div class="grid grid-cols-2 gap-4">
							<div class="flex flex-col gap-2">
								<label class="text-xs font-bold text-slate-500 uppercase">Primary Color</label>
								<div
									class="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2 dark:border-slate-700 dark:bg-slate-800"
								>
									<div class="size-6 rounded bg-primary"></div>
									<span class="font-mono text-xs dark:text-slate-300">#135BEC</span>
								</div>
							</div>
							<div class="flex flex-col gap-2">
								<label class="text-xs font-bold text-slate-500 uppercase">Accent Color</label>
								<div
									class="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2 dark:border-slate-700 dark:bg-slate-800"
								>
									<div class="size-6 rounded bg-emerald-500"></div>
									<span class="font-mono text-xs dark:text-slate-300">#10B981</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
		<div
			class="mt-4 mb-12 flex items-center justify-between border-t border-slate-200 pt-6 dark:border-slate-800"
		>
			<div class="flex items-center gap-3">
				<span class="material-symbols-outlined text-slate-400">history</span>
				<p class="text-sm text-slate-500">
					Last updated by <span class="font-semibold text-slate-700 dark:text-slate-300"
						>Alex Rivera</span
					> on Oct 24, 2023
				</p>
			</div>
			<div class="flex gap-4">
				<button
					class="px-6 py-2.5 font-bold text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
				>
					Discard Changes
				</button>
				<button
					class="rounded-lg bg-primary px-8 py-2.5 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
				>
					Update Settings
				</button>
			</div>
		</div>
	</div>
</div>
