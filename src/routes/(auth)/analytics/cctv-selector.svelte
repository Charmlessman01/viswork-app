<script lang="ts">
	import * as DropdownMenu from '@/components/ui/dropdown-menu';
	import * as Select from '@/components/ui/select';
	import { t } from '@/translations';
	import { Cctv, Check } from 'lucide-svelte';

	type Props = {
		cctvs: { id: string; name: string }[];
		cctvId: string;
		isMobile: boolean;
	};

	let { cctvs, cctvId = $bindable('all'), isMobile }: Props = $props();
</script>

{#if isMobile}
	<DropdownMenu.Sub>
		<DropdownMenu.SubTrigger>
			<Cctv class="size-4" />
			{#if cctvId === 'all'}
				<span>{$t('analytics.allCctv')}</span>
			{:else}
				<span>{cctvs.find((c) => c.id === cctvId)?.name}</span>
			{/if}
		</DropdownMenu.SubTrigger>
		<DropdownMenu.SubContent>
			<DropdownMenu.Item onclick={() => (cctvId = 'all')}>
				{$t('analytics.allCctv')}
				{#if cctvId === 'all'}
					<Check class="mr-2 size-4" />
				{/if}
			</DropdownMenu.Item>
			{#each cctvs as cctv}
				<DropdownMenu.Item onclick={() => (cctvId = cctv.id)}>
					{cctv.name}
					{#if cctvId === cctv.id}
						<Check class="mr-2 size-4" />
					{/if}
				</DropdownMenu.Item>
			{/each}
		</DropdownMenu.SubContent>
	</DropdownMenu.Sub>
{:else}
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
{/if}
