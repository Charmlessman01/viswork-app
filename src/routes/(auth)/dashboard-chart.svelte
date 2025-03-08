<script lang="ts">
	import * as Chart from '@/components/ui/chart';
	import * as Card from '@/components/ui/card';
	import * as Select from '@/components/ui/select';
	import { Area, AreaChart, LinearGradient, Tooltip } from 'layerchart';
	import { curveNatural } from 'd3-shape';
	import { t } from '@/translations';
	import { onMount } from 'svelte';
	import { useGraphqlContext } from '@/context/graphql';
	import { DASHBOARD_CHART } from '@/services/graphql/schema/dashboard';
	import type { DashboardChartQuery } from '@/services/graphql/__generated__/graphql';
	import { toast } from 'svelte-sonner';
	import moment from 'moment';

	type Data = { date: Date; value: number }[];

	const { client } = useGraphqlContext();

	let span = $state('weekly');
	let data: Data = $state([]);

	let config: Chart.ChartConfig = {
		value: { label: 'Value', color: 'hsl(var(--primary))' }
	};

	const loadData = async () => {
		const { data: res, error } = await client.query<DashboardChartQuery>(DASHBOARD_CHART, {});
		if (error) {
			toast.error(error.message);
			return;
		}

		if (!res) {
			toast.error('Failed to get dashboard chart data');
			return;
		}
		data = res.dashboardChart
			.map((d) => ({ date: new Date(d.date), value: d.value }))
			.sort((a, b) => a.date.getTime() - b.date.getTime());
	};

	const weekly = (data: Data) => {
		const lastWeek = new Date();
		lastWeek.setDate(lastWeek.getDate() - 6);
		const map: Map<string, number> = new Map();
		for (let i = 6; i >= 0; i--) {
			const date = new Date();
			date.setDate(date.getDate() - i);
			map.set(moment(date).format('DD-MM-YYYY'), 0);
		}
		const filtered = data.filter((d) => d.date >= lastWeek);
		for (const d of filtered) {
			const day = moment(d.date).format('DD-MM-YYYY');
			if (map.has(day)) {
				map.set(day, map.get(day)! + d.value);
			} else {
				map.set(day, d.value);
			}
		}
		return Array.from(map.entries()).map(([date, value]) => ({
			date: moment(date, 'DD-MM-YYYY').toDate(),
			value
		}));
	};

	const monthly = (data: Data) => {
		const lastMonth = new Date();
		lastMonth.setDate(lastMonth.getDate() - 29);
		const map: Map<string, number> = new Map();
		for (let i = 29; i >= 0; i--) {
			const date = new Date();
			date.setDate(date.getDate() - i);
			map.set(moment(date).format('DD-MM-YYYY'), 0);
		}
		const filtered = data.filter((d) => d.date >= lastMonth);
		for (const d of filtered) {
			const day = moment(d.date).format('DD-MM-YYYY');
			if (map.has(day)) {
				map.set(day, map.get(day)! + d.value);
			} else {
				map.set(day, d.value);
			}
		}
		return Array.from(map.entries()).map(([date, value]) => ({
			date: moment(date, 'DD-MM-YYYY').toDate(),
			value
		}));
	};

	const yearly = (data: Data) => {
		const lastYear = new Date();
		lastYear.setFullYear(lastYear.getFullYear() - 1);
		const map: Map<string, number> = new Map();
		for (let i = 0; i < 12; i++) {
			const date = new Date();
			date.setMonth(date.getMonth() - i);
			map.set(moment(date).format('MM-YYYY'), 0);
		}
		const filtered = data.filter((d) => d.date >= lastYear);
		for (const d of filtered) {
			const year = moment(d.date).format('MM-YYYY');
			if (map.has(year)) {
				map.set(year, map.get(year)! + d.value);
			} else {
				map.set(year, d.value);
			}
		}
		console.log(map);
		return Array.from(map.entries()).map(([year, value]) => ({
			date: moment(year, 'MM-YYYY').toDate(),
			value
		}));
	};

	const processedData: Data = $derived.by(() => {
		switch (span) {
			case 'weekly':
				return weekly(data);
			case 'monthly':
				return monthly(data);
			case 'yearly':
				return yearly(data);
			default:
				return [];
		}
	});

	// Format x-axis label based on selected span using moment
	const formatXAxisLabel = (date: Date) => {
		const momentDate = moment(date);
		switch (span) {
			case 'weekly':
				return momentDate.format('ddd'); // Mon, Tue, etc.
			case 'monthly':
				return momentDate.format('D MMM'); // 1 Feb, 2 Feb, etc.
			case 'yearly':
				return momentDate.format('MMM'); // Jan, Feb, etc.
			default:
				return momentDate.format('D MMM YYYY'); // 1 Feb 2025
		}
	};

	onMount(() => {
		loadData();
	});
</script>

<Card.Root class="flex h-[300px] w-full flex-1 flex-col overflow-hidden md:h-full">
	<Card.Header>
		<div class="flex items-center justify-between">
			<Card.Title>{$t('dashboard.chart.title')}</Card.Title>
			<Select.Root type="single" bind:value={span}>
				<Select.Trigger class="w-fit">
					{#if !span}
						{$t('dashboard.chart.period')}
					{:else}
						{$t(`dashboard.chart.${span}`)}
					{/if}
				</Select.Trigger>
				<Select.Content>
					<Select.Item value="weekly">{$t('dashboard.chart.weekly')}</Select.Item>
					<Select.Item value="monthly">{$t('dashboard.chart.monthly')}</Select.Item>
					<Select.Item value="yearly">{$t('dashboard.chart.yearly')}</Select.Item>
				</Select.Content>
			</Select.Root>
		</div>
		<Card.Description class="text-xl font-semibold text-muted-foreground"
			>{processedData.reduce((a, b) => a + b.value, 0).toLocaleString()}</Card.Description
		>
	</Card.Header>
	<Card.Content class="h-full flex-1 overflow-hidden">
		<Chart.Container class="h-full w-full px-8">
			<AreaChart
				data={processedData}
				x="date"
				y="value"
				series={[
					{
						key: 'value',
						label: 'Value',
						color: 'hsl(var(--primary))'
					}
				]}
				props={{
					xAxis: { format: formatXAxisLabel },
					grid: {
						y: { style: 'stroke-dasharray: 5; stroke: hsl(var(--border))' }
					}
				}}
			>
				<svelte:fragment slot="marks">
					<LinearGradient class="from-primary/50 to-primary/0" vertical let:gradient>
						<Area line={{ class: 'stroke-primary' }} fill={gradient} curve={curveNatural} tweened />
					</LinearGradient>
				</svelte:fragment>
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
			</AreaChart>
		</Chart.Container>
	</Card.Content>
</Card.Root>
