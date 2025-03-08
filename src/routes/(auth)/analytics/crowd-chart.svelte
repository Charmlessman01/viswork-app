<script lang="ts">
	import * as Card from '@/components/ui/card';
	import * as Chart from '@/components/ui/chart';
	import type { CrowdChartData } from './types';
	import { t } from '@/translations';
	import ChartLegend from '@/components/custom/chart/chart-legend.svelte';
	import { LineChart, Tooltip } from 'layerchart';
	import moment from 'moment';
	import { curveNatural } from 'd3-shape';
	import Loading from '@/components/custom/others/loading.svelte';

	type Props = {
		span: string;
		data: CrowdChartData[];
		loading: boolean;
	};

	let { span, data, loading }: Props = $props();

	let males = $derived(data.reduce((a, b) => a + b.male, 0));
	let females = $derived(data.reduce((a, b) => a + b.female, 0));
	let unknowns = $derived(data.reduce((a, b) => a + b.unknown, 0));

	const config: Chart.ChartConfig = {
		male: {
			label: $t('common.male'),
			color: 'var(--chart-person-male)'
		},
		female: {
			label: $t('common.female'),
			color: 'var(--chart-person-female)'
		},
		unknown: {
			label: $t('common.unknown'),
			color: 'var(--chart-person)'
		}
	};

	const formatXAxisLabel = (date: Date) => {
		switch (span) {
			case 'daily':
				return moment(date).format('D/MMM HH:00'); // 1 Jan 20:00
			case 'weekly':
				return moment(date).format('ddd'); // Mon, Tue, etc.
			case 'monthly':
				return moment(date).format('D MMM'); // 1 Feb, 2 Feb, etc.
			case 'yearly':
				return moment(date).format('MMM'); // Jan, Feb, etc.
			default:
				return moment(date).format('D MMM YYYY'); // 1 Feb 2025
		}
	};
</script>

<Card.Root class="relative flex h-[350px] w-full flex-col overflow-hidden md:h-[500px]">
	<Card.Header>
		<div class="flex items-center gap-4">
			<ChartLegend label={$t('common.male')} color="bg-[var(--chart-person-male)]" value={males} />
			<ChartLegend
				label={$t('common.female')}
				color="bg-[var(--chart-person-female)]"
				value={females}
			/>
			<ChartLegend label={$t('common.unknown')} color="bg-[var(--chart-person)]" value={unknowns} />
		</div>
	</Card.Header>
	<Card.Content class="h-full w-full flex-1 overflow-hidden">
		{#if loading}
			<div class="flex h-full w-full items-center justify-center">
				<Loading />
			</div>
		{:else}
			<Chart.Container class="h-full w-full px-8">
				<LineChart
					{data}
					x="date"
					series={Object.entries(config).map(([key, value]) => ({
						key: key,
						color: value.color,
						label: value.label
					}))}
					props={{
						xAxis: { format: formatXAxisLabel },
						spline: { curve: curveNatural },
						grid: {
							y: { style: 'stroke-dasharray: 5; stroke: hsl(var(--border))' }
						}
					}}
				>
					<svelte:fragment slot="tooltip">
						<Tooltip.Root let:data>
							<Chart.Tooltip
								tooltipLabel={formatXAxisLabel(data.date)}
								payload={data}
								{config}
								indicator="line"
							/>
						</Tooltip.Root>
					</svelte:fragment>
				</LineChart>
			</Chart.Container>
		{/if}
	</Card.Content>
</Card.Root>
