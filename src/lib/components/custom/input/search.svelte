<script lang="ts">
	import Input from '@/components/ui/input/input.svelte';
	import { cn } from '@/utils';
	import { Search } from 'lucide-svelte';

	type Props = {
		value: string;
		placeholder: string;
        class?: string;
	};

	let { value = $bindable(''), placeholder, class: className }: Props = $props();
</script>

<div class={cn("relative", className)}>
    <Search class="absolute size-4 text-muted-foreground left-3 top-1/2 -translate-y-1/2" />
	<Input type="search" bind:value {placeholder} class="pl-10" />
</div>
