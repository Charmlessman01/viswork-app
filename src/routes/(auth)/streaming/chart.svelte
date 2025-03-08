<script lang="ts">
	import * as Chart from '@/components/ui/chart';
	import type { ChartData } from './types';
	import { t } from '@/translations';
	import { Area, AreaChart, LinearGradient, Tooltip } from 'layerchart';
	import moment from 'moment';
	import { curveNatural } from 'd3-shape';

	type Props = {
		data: Record<string, ChartData[]>;
		selectedCctv: string;
	};

	let { data, selectedCctv }: Props = $props();

	let chartData = $derived.by(() => {
		if (selectedCctv === 'all') {
			const newData: ChartData[] = [];
			for (const [cctvId, value] of Object.entries(data)) {
				// check if date is already in newData
				for (const item of value) {
					const index = newData.findIndex((d) => d.date.getTime() === item.date.getTime());
					if (index !== -1) {
						newData[index] = {
							...newData[index],
							car: newData[index].car + item.car,
							bus: newData[index].bus + item.bus,
							truck: newData[index].truck + item.truck,
							motorcycle: newData[index].motorcycle + item.motorcycle,
							bicycle: newData[index].bicycle + item.bicycle,
							person: newData[index].person + item.person
						};
					} else {
						newData.push(item);
					}
				}
			}
			return newData;
		} else {
			return data[selectedCctv] || [];
		}
	});

	const chartConfig: Chart.ChartConfig = {
		car: {
			label: $t('common.car'),
			color: 'var(--chart-car)'
		},
		bus: {
			label: $t('common.bus'),
			color: 'var(--chart-bus)'
		},
		truck: {
			label: $t('common.truck'),
			color: 'var(--chart-truck)'
		},
		motorcycle: {
			label: $t('common.motorcycle'),
			color: 'var(--chart-motorcycle)'
		},
		bicycle: {
			label: $t('common.bicycle'),
			color: 'var(--chart-bicycle)'
		},
		person: {
			label: $t('common.person'),
			color: 'var(--chart-person)'
		}
	};
</script>

<Chart.Container class="h-[350px] w-full">
	<AreaChart
		data={chartData}
		series={Object.entries(chartConfig).map(([key, value]) => ({
			key: key,
			color: value.color,
			label: value.label
		}))}
		xNice
		x="date"
		props={{
			xAxis: { format: (date) => moment(date).format('HH:mm') },
			grid: {
				y: { style: 'stroke-dasharray: 5; stroke: hsl(var(--border))' }
			}
		}}
	>
		<svelte:fragment slot="marks" let:visibleSeries let:getAreaProps>
			{#each visibleSeries as s, i (s.key)}
				<LinearGradient stops={[s.color, 'transparent']} vertical let:gradient>
					<Area {...getAreaProps(s, i)} fill={gradient} curve={curveNatural} tweened />
				</LinearGradient>
			{/each}
		</svelte:fragment>
		<svelte:fragment slot="tooltip">
			<Tooltip.Root let:data>
				<Chart.Tooltip
					tooltipLabel={moment(data.date).format('HH:mm')}
					payload={data}
					config={chartConfig}
					indicator="line"
				/>
			</Tooltip.Root>
		</svelte:fragment>
	</AreaChart>
</Chart.Container>
