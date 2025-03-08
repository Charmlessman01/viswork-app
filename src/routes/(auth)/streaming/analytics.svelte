<script lang="ts">
	import * as Card from '@/components/ui/card';
	import * as Select from '@/components/ui/select';
	import { useGraphqlContext } from '@/context/graphql';
	import type {
		AllCctvsQuery,
		DetectionStreamsSubscription
	} from '@/services/graphql/__generated__/graphql';
	import { DETECTIONS } from '@/services/graphql/schema/detections';
	import { onMount } from 'svelte';
	import type { ChartData } from './types';
	import moment from 'moment';
	import { t } from '@/translations';
	import { Cctv } from 'lucide-svelte';
	import ChartLegend from '@/components/custom/chart/chart-legend.svelte';
	import Chart from './chart.svelte';
	import Records from './records.svelte';
	import type { Detection } from '@/components/custom/table';

	type Props = {
		cctvs: AllCctvsQuery['cctvs'];
	};

	let { cctvs }: Props = $props();
	const { client } = useGraphqlContext();

	let selectedCctv = $state('all');
	let detections: Record<string, Detection[]> = $state({});
	let chartData: Record<string, ChartData[]> = $state({});
	let car: Record<string, number> = $state({});
	let bus: Record<string, number> = $state({});
	let truck: Record<string, number> = $state({});
	let motorcycle: Record<string, number> = $state({});
	let bicycle: Record<string, number> = $state({});
	let person: Record<string, number> = $state({});

	const carCount = $derived(
		selectedCctv === 'all' ? Object.values(car).reduce((a, b) => a + b, 0) : car[selectedCctv] || 0
	);
	const busCount = $derived(
		selectedCctv === 'all' ? Object.values(bus).reduce((a, b) => a + b, 0) : bus[selectedCctv] || 0
	);
	const truckCount = $derived(
		selectedCctv === 'all'
			? Object.values(truck).reduce((a, b) => a + b, 0)
			: truck[selectedCctv] || 0
	);
	const motorcycleCount = $derived(
		selectedCctv === 'all'
			? Object.values(motorcycle).reduce((a, b) => a + b, 0)
			: motorcycle[selectedCctv] || 0
	);
	const bicycleCount = $derived(
		selectedCctv === 'all'
			? Object.values(bicycle).reduce((a, b) => a + b, 0)
			: bicycle[selectedCctv] || 0
	);
	const personCount = $derived(
		selectedCctv === 'all'
			? Object.values(person).reduce((a, b) => a + b, 0)
			: person[selectedCctv] || 0
	);

	const addData = (data: DetectionStreamsSubscription['detections']) => {
		const date = new Date(data.timestamp);
		// make the date to be 5 minutes interval
		date.setMinutes(date.getMinutes() - (date.getMinutes() % 5));
		const formattedDate = moment(date).format('YYYY-MM-DD HH:mm');
		const normalizedDate = moment(formattedDate, 'YYYY-MM-DD HH:mm').toDate();

		// check if the cctvId is already in the chartData
		if (!chartData[data.cctvId]) {
			chartData[data.cctvId] = [];
		}

		// update the chart data
		const chart = chartData[data.cctvId]!;

		// check if the date is already in the chart
		const index = chart.findIndex((d) => d.date.getTime() === normalizedDate.getTime());
		if (index !== -1) {
			chart[index] = {
				...chart[index],
				car: chart[index].car + (data.class === 'car' ? 1 : 0),
				bus: chart[index].bus + (data.class === 'bus' ? 1 : 0),
				truck: chart[index].truck + (data.class === 'truck' ? 1 : 0),
				motorcycle: chart[index].motorcycle + (data.class === 'motorcycle' ? 1 : 0),
				bicycle: chart[index].bicycle + (data.class === 'bicycle' ? 1 : 0),
				person: chart[index].person + (data.class === 'person' ? 1 : 0)
			};
		} else {
			chart.push({
				date: normalizedDate,
				car: data.class === 'car' ? 1 : 0,
				bus: data.class === 'bus' ? 1 : 0,
				truck: data.class === 'truck' ? 1 : 0,
				motorcycle: data.class === 'motorcycle' ? 1 : 0,
				bicycle: data.class === 'bicycle' ? 1 : 0,
				person: data.class === 'person' ? 1 : 0
			});
		}
	};

	const addCount = (data: DetectionStreamsSubscription['detections']) => {
		car[data.cctvId] = (car[data.cctvId] || 0) + (data.class === 'car' ? 1 : 0);
		bus[data.cctvId] = (bus[data.cctvId] || 0) + (data.class === 'bus' ? 1 : 0);
		truck[data.cctvId] = (truck[data.cctvId] || 0) + (data.class === 'truck' ? 1 : 0);
		motorcycle[data.cctvId] =
			(motorcycle[data.cctvId] || 0) + (data.class === 'motorcycle' ? 1 : 0);
		bicycle[data.cctvId] = (bicycle[data.cctvId] || 0) + (data.class === 'bicycle' ? 1 : 0);
		person[data.cctvId] = (person[data.cctvId] || 0) + (data.class === 'person' ? 1 : 0);
	};

	const addDetection = (data: DetectionStreamsSubscription['detections']) => {
		detections[data.cctvId] = [
			...(detections[data.cctvId] || []),
			{
				id: data.id,
				class: data.class,
				timestamp: data.timestamp,
				cctv: data.cctv?.name || 'Unknown'
			}
		];
	};

	onMount(() => {
		const subs = client
			.subscription<DetectionStreamsSubscription>(DETECTIONS, {})
			.subscribe(({ data }) => {
				if (data && cctvs.find((c) => c.id === data.detections.cctvId)) {
					addDetection(data.detections);
					addData(data.detections);
					addCount(data.detections);
				}
			});
		return () => {
			subs.unsubscribe();
		};
	});
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>
			<div class="flex items-center justify-between">
				<span>{$t('common.analytics')}</span>
				<div class="flex items-center gap-2">
					<Select.Root type="single" bind:value={selectedCctv}>
						<Select.Trigger class="w-fit">
							<Cctv class="mr-2 size-4" />
							{#if selectedCctv === 'all'}
								{$t('common.all')}
							{:else}
								{cctvs.find((c) => c.id === selectedCctv)?.name}
							{/if}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="all">{$t('common.all')}</Select.Item>
							{#each cctvs as cctv (cctv.id)}
								<Select.Item value={cctv.id}>{cctv.name}</Select.Item>
							{/each}
						</Select.Content>
					</Select.Root>
				</div>
			</div>
			<div class="flex items-center gap-4">
				<ChartLegend color="bg-[var(--chart-car)]" label={$t('common.car')} value={carCount} />
				<ChartLegend color="bg-[var(--chart-bus)]" label={$t('common.bus')} value={busCount} />
				<ChartLegend
					color="bg-[var(--chart-truck)]"
					label={$t('common.truck')}
					value={truckCount}
				/>
				<ChartLegend
					color="bg-[var(--chart-motorcycle)]"
					label={$t('common.motorcycle')}
					value={motorcycleCount}
				/>
				<ChartLegend
					color="bg-[var(--chart-bicycle)]"
					label={$t('common.bicycle')}
					value={bicycleCount}
				/>
				<ChartLegend
					color="bg-[var(--chart-person)]"
					label={$t('common.person')}
					value={personCount}
				/>
			</div>
		</Card.Title>
	</Card.Header>
	<Card.Content>
		<Chart data={chartData} {selectedCctv} />
	</Card.Content>
</Card.Root>
<br />
<Records data={detections} {selectedCctv} />
