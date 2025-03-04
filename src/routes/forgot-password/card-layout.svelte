<script lang="ts">
	import * as Card from '@/components/ui/card';
	import type { Snippet } from 'svelte';

	type Props = {
		title: string;
		description: string;
		children: Snippet<[]>;
		footer?: Snippet<[]>;
	};

	let { title, description, children, footer }: Props = $props();
</script>

<Card.Root class="w-full md:w-[35%]">
	<Card.Header>
		<Card.Title>
			{title}
		</Card.Title>
		<Card.Description>
			{description}
		</Card.Description>
	</Card.Header>
	<Card.Content class="grid gap-4">
		{@render children?.()}
	</Card.Content>
	{#if footer}
		<Card.Footer>
			{@render footer?.()}
		</Card.Footer>
	{/if}
</Card.Root>
