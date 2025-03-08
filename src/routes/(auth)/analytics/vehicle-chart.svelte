<script lang="ts">
	import * as Card from '@/components/ui/card';
	import * as Chart from '@/components/ui/chart';
	import type { VehicleChartData } from './types';
	import { t } from '@/translations';
	import ChartLegend from '@/components/custom/chart/chart-legend.svelte';
	import { LineChart, Tooltip } from 'layerchart';
	import moment from 'moment';
	import { curveNatural } from 'd3-shape';
	import Loading from '@/components/custom/others/loading.svelte';

	type Props = {
		span: string;
		data: VehicleChartData[];
		loading: boolean;
	};

	let { span, data, loading }: Props = $props();

	let cars = $derived(data.reduce((a, b) => a + b.cars, 0));
	let motorcycles = $derived(data.reduce((a, b) => a + b.motorcycles, 0));
	let bikes = $derived(data.reduce((a, b) => a + b.bikes, 0));
	let buses = $derived(data.reduce((a, b) => a + b.buses, 0));
	let trucks = $derived(data.reduce((a, b) => a + b.trucks, 0));

	const config: Chart.ChartConfig = {
		cars: {
			label: $t('common.car'),
			color: 'var(--chart-car)'
		},
		trucks: {
			label: $t('common.truck'),
			color: 'var(--chart-truck)'
		},
		buses: {
			label: $t('common.bus'),
			color: 'var(--chart-bus)'
		},
		motorcycles: {
			label: $t('common.motorcycle'),
			color: 'var(--chart-motorcycle)'
		},
		bikes: {
			label: $t('common.bicycle'),
			color: 'var(--chart-bicycle)'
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
			<ChartLegend label={$t('common.car')} color="bg-[var(--chart-car)]" value={cars} />
			<ChartLegend label={$t('common.truck')} color="bg-[var(--chart-truck)]" value={trucks} />
			<ChartLegend label={$t('common.bus')} color="bg-[var(--chart-bus)]" value={buses} />
			<ChartLegend
				label={$t('common.motorcycle')}
				color="bg-[var(--chart-motorcycle)]"
				value={motorcycles}
			/>
			<ChartLegend label={$t('common.bicycle')} color="bg-[var(--chart-bicycle)]" value={bikes} />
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
