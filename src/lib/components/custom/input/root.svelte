<script lang="ts" generics="T">
	import { setContext, type Snippet } from 'svelte';
	import type { InputContext } from '.';

	type Props = {
		context: InputContext<T>;
		children?: Snippet<[]>;
	};

	let { context, children }: Props = $props();
	setContext('input-context', context);
</script>

<div class="grid gap-2">
	{@render children?.()}
</div>
