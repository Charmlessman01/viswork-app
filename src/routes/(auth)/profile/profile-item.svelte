<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		title: string;
		description: string;
		children?: Snippet<[]>;
	};

	let { title, description, children }: Props = $props();
</script>

<div class="grid gap-4">
	<div>
		<h3 class="text-lg font-semibold">{title}</h3>
		<p class="text-sm text-muted-foreground">{description}</p>
	</div>
	{#if children}
		<div>
			{@render children()}
		</div>
	{/if}
</div>
