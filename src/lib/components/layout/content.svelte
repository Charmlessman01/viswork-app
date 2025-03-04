<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		children: Snippet<[]>;
		title?: string;
	};

	let { children, title }: Props = $props();
</script>

<svelte:head>
	<title>VISWORK - {title}</title>
</svelte:head>

<div class="h-full w-full flex-1 overflow-hidden">
	<div class="py-4">
		<h1 class="text-2xl font-semibold">{title}</h1>
	</div>
	{@render children?.()}
</div>
