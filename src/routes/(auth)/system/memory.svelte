<script lang="ts">
	import * as Card from '@/components/ui/card';
	import { formatBytes } from '@/utils';
	import { t } from '@/translations';
	import ChartLegend from '@/components/custom/chart/chart-legend.svelte';

	type Props = {
		used: number;
		total: number;
	};

	let { used, total }: Props = $props();

	const usedPercentage = Math.min(Math.max((used / total) * 100, 0), 100);
	const clampedPercentage = Math.min(Math.max(usedPercentage, 0), 100);
	const filledBars = Math.round(clampedPercentage);
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{$t('system.memory')}</Card.Title>
	</Card.Header>
	<Card.Content>
		<div class="flex items-center gap-6">
			<ChartLegend label={$t('system.used')} value={formatBytes(used)} color="bg-primary" />
			<ChartLegend label={$t('system.available')} color="bg-muted">
				{#snippet value()}
					<div class="flex items-center gap-2">
						<span>{formatBytes(total - used)}</span>
						<div class="text-sm">
							{$t('system.usedPercentage', { percentage: usedPercentage.toFixed(2) })}
						</div>
					</div>
				{/snippet}
			</ChartLegend>
		</div>
	</Card.Content>
	<Card.Footer>
		<div class="h-6 w-full overflow-hidden rounded-sm bg-muted">
			<div class="grid h-full w-full grid-cols-[repeat(100,1fr)] gap-[2px]">
				{#each { length: 100 } as _, i}
					<div class="h-full rounded-[2px] {i < filledBars ? 'bg-primary' : 'bg-muted'}"></div>
				{/each}
			</div>
		</div>
	</Card.Footer>
</Card.Root>
