<script lang="ts">
	import { getContext, type Snippet } from 'svelte';
	import type { InputContext } from '.';
	import Label from './label.svelte';
	import { Checkbox } from '@/components/ui/checkbox';

	type Props = {
		children?: Snippet<[]>;
	};

	let { value: cxValue, id }: InputContext<boolean> = getContext('input-context');
	let { children }: Props = $props();
	let value = $state($cxValue);

	$effect(() => {
		cxValue.set(value);
	});
</script>

<Label class="flex items-center gap-2 font-normal">
	<Checkbox {id} bind:checked={value} />
	<span>
		{@render children?.()}
	</span>
</Label>
