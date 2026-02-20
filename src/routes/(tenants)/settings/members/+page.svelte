<script lang="ts">
	import MembersAndInvitations from '$lib/organizations/ui/MembersAndInvitations.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<MembersAndInvitations />
