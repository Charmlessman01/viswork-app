<script lang="ts" generics="T">
	import { Label } from '@/components/ui/label';
	import { getContext, type Snippet } from 'svelte';
	import type { InputContext } from '.';
	type Props = {
		children?: Snippet<[]>;
		class?: string;
	};

	let { children, class: className }: Props = $props();
	let ctx: InputContext<T> = getContext('input-context');
</script>

<Label for={ctx.id} class={className}>
	{@render children?.()}
</Label>
