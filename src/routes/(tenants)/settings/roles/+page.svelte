<script lang="ts">
	import { page } from '$app/stores';
</script>

<div>
	<div class="mb-8 flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold text-slate-900 dark:text-white">Roles & Permissions</h1>
			<p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
				Manage user roles and access levels.
			</p>
		</div>
	</div>
	<div
		class="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-12 dark:border-slate-800 dark:bg-slate-900/50"
	>
		<div class="mb-4 rounded-full bg-slate-100 p-4 dark:bg-slate-800">
			<span class="material-symbols-outlined text-4xl text-slate-400">admin_panel_settings</span>
		</div>
		<h3 class="mb-2 text-lg font-bold text-slate-900 dark:text-white">Coming Soon</h3>
		<p class="max-w-md text-center text-slate-500 dark:text-slate-400">
			We are working on advanced role-based access control. Check back later for updates.
		</p>
	</div>
</div>
