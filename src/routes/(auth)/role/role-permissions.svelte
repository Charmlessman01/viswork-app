<script lang="ts">
	import Badge from '@/components/ui/badge/badge.svelte';
	import type { Permission } from '@/services/graphql/__generated__/graphql';

	type Props = {
		permissions: Permission[];
	};

	const { permissions } = $props();
</script>

<div class="flex flex-wrap gap-2">
	{#each permissions as permission}
		<Badge variant="outline">{permission}</Badge>
	{/each}
</div>
