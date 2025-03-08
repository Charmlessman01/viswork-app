<script lang="ts">
	import * as DropdownMenu from '@/components/ui/dropdown-menu';
	import { buttonVariants } from '@/components/ui/button';
	import { EllipsisVertical } from 'lucide-svelte';
	import CctvSelector from './cctv-selector.svelte';
	import SpanSelector from './span-selector.svelte';
	import { cn } from '@/utils';
	import Download from './download.svelte';
	import { IsMobile } from '@/hooks/is-mobile.svelte';

	type Props = {
		cctvId: string;
		cctvs: { id: string; name: string }[];
		span: string;
	};

	let { cctvId = $bindable(''), cctvs, span = $bindable('daily') }: Props = $props();
	let isMobile = new IsMobile();
</script>

<div class="flex items-center gap-2">
	<Download />
	{#if isMobile.current}
		<DropdownMenu.Root>
			<DropdownMenu.Trigger class={cn(buttonVariants({ variant: 'outline', size: 'icon' }))}>
				<EllipsisVertical class="size-4" />
			</DropdownMenu.Trigger>
			<DropdownMenu.Content>
				<CctvSelector bind:cctvId {cctvs} isMobile={isMobile.current} />
				<SpanSelector bind:span isMobile={isMobile.current} />
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	{:else}
		<CctvSelector bind:cctvId {cctvs} isMobile={isMobile.current} />
		<SpanSelector bind:span isMobile={isMobile.current} />
	{/if}
</div>
