<script lang="ts">
	import type { PageProps } from './$types';
	import UserProfile from '$lib/users/ui/UserProfile.svelte';

	let { data }: PageProps = $props();
</script>

<div class="max-w-screen-md">
	<h1 class="h3 mb-6 font-bold">Profile</h1>
	<UserProfile initialData={data.initialData} />
</div>
