<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		label: string;
		value: number | string | Snippet<[]>;
		color: string;
	};

	let { label, value, color }: Props = $props();
</script>

<div>
	<div class="flex items-center gap-1">
		<div class="size-2 rounded-full {color}"></div>
		<span class="text-muted-foreground">{label}</span>
	</div>
	<h1 class="font-semibold">
		{#if typeof value === 'number' || typeof value === 'string'}
			{value.toLocaleString()}
		{:else}
			{@render value()}
		{/if}
	</h1>
</div>
