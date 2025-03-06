<script lang="ts">
	import * as Select from '@/components/ui/select';
	import { t } from '@/translations';
	import { Cctv } from 'lucide-svelte';

	type Props = {
		cctvs: { id: string; name: string }[];
		cctvId: string;
	};

	let { cctvs, cctvId = $bindable('all') }: Props = $props();
</script>

<Select.Root type="single" bind:value={cctvId}>
	<Select.Trigger class="gap-2">
        <Cctv class="size-4" />
		{#if cctvId === 'all'}
			<span>{$t('analytics.allCctv')}</span>
        {:else}
            <span>{cctvs.find((c) => c.id === cctvId)?.name}</span>
		{/if}
	</Select.Trigger>
	<Select.Content>
		<Select.Item value="all">{$t('analytics.allCctv')}</Select.Item>
		{#each cctvs as cctv}
			<Select.Item value={cctv.id}>{cctv.name}</Select.Item>
		{/each}
	</Select.Content>
</Select.Root>
