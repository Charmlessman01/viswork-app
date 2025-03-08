<script lang="ts">
	import * as Card from '@/components/ui/card';
	import * as Chart from '@/components/ui/chart';
	import { formatBytes } from '@/utils';
	import { t } from '@/translations';
	import ChartLegend from '@/components/custom/chart/chart-legend.svelte';
	import { PieChart } from 'layerchart';

	type Props = {
		used: number;
		total: number;
	};

	let { used, total }: Props = $props();
	let usedPercentage = Math.min(Math.max((used / total) * 100, 0), 100);
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{$t('system.storage')}</Card.Title>
	</Card.Header>
	<Card.Content>
		<div class="grid gap-2 xl:grid-cols-2">
			<Chart.Container class="h-[150px] w-full">
				<PieChart
					data={[{ key: 'used', value: used }]}
					key="used"
					value="value"
					maxValue={total}
					outerRadius={-25}
					innerRadius={-20}
					cornerRadius={10}
					series={[
						{
							key: 'used',
							color: 'hsl(var(--primary))',
							label: $t('system.used')
						}
					]}
				/>
			</Chart.Container>
			<div class="flex gap-4 xl:flex-col xl:justify-center">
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
		</div>
	</Card.Content>
</Card.Root>
