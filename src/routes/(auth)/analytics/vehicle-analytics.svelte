<script lang="ts">
	import { useGraphqlContext } from '@/context/graphql';
	import {
		AnalyticsSpan,
		type VehicleAnalyticsQuery,
		type VehicleAnalyticsQueryVariables
	} from '@/services/graphql/__generated__/graphql';
	import { VEHICLE_ANALYTICS } from '@/services/graphql/schema/analytics';
	import moment from 'moment';
	import { toast } from 'svelte-sonner';
	import type { VehicleChartData } from './types';
	import VehicleChart from './vehicle-chart.svelte';
	import VehicleCapture from './vehicle-capture.svelte';

	type Props = {
		span: string;
		cctvId: string;
	};

	let { span, cctvId }: Props = $props();
	const { client } = useGraphqlContext();
	let data: VehicleChartData[] = $state([]);
	let loading = $state(false);

	function getSpan(span: string) {
		switch (span) {
			case 'daily':
				return AnalyticsSpan.Daily;
			case 'weekly':
				return AnalyticsSpan.Weekly;
			case 'monthly':
				return AnalyticsSpan.Monthly;
			case 'yearly':
				return AnalyticsSpan.Yearly;
			default:
				return AnalyticsSpan.Daily;
		}
	}

	function processData(res: VehicleAnalyticsQuery['vehicleChart']): VehicleChartData[] {
		if (span === 'daily') {
			const lastDay = new Date();
			lastDay.setDate(lastDay.getDate() - 1);
			const map: Map<string, Omit<VehicleChartData, 'date'>> = new Map();
			for (let i = 24; i >= 0; i--) {
				const now = new Date();
				now.setHours(now.getHours() - i);
				map.set(moment(now).format('DD-MM HH'), {
					cars: 0,
					motorcycles: 0,
					buses: 0,
					trucks: 0,
					bikes: 0
				});
			}

			const filtered = res.filter((d) => new Date(d.date) >= lastDay);
			for (const d of filtered) {
				const key = moment(d.date).format('DD-MM HH');
				if (map.has(key)) {
					const current = map.get(key)!;
					map.set(key, {
						cars: current.cars + d.cars,
						motorcycles: current.motorcycles + d.motorcycles,
						buses: current.buses + d.buses,
						trucks: current.trucks + d.trucks,
						bikes: current.bikes + d.bikes
					});
				} else {
					map.set(key, {
						cars: d.cars,
						motorcycles: d.motorcycles,
						buses: d.buses,
						trucks: d.trucks,
						bikes: d.bikes
					});
				}
			}

			return Array.from(map.entries()).map(([key, value]) => ({
				date: moment(key, 'DD-MM HH').toDate(),
				...value
			}));
		}

		if (span === 'weekly') {
			const lastWeek = new Date();
			lastWeek.setDate(lastWeek.getDate() - 6);
			console.log(lastWeek);
			const map: Map<string, Omit<VehicleChartData, 'date'>> = new Map();
			for (let i = 6; i >= 0; i--) {
				const now = new Date();
				now.setDate(now.getDate() - i);
				map.set(moment(now).format('DD-MM'), {
					cars: 0,
					motorcycles: 0,
					buses: 0,
					trucks: 0,
					bikes: 0
				});
			}

			const filtered = res.filter((d) => new Date(d.date) >= lastWeek);
			for (const d of filtered) {
				const key = moment(d.date).format('DD-MM');
				if (map.has(key)) {
					const current = map.get(key)!;
					map.set(key, {
						cars: current.cars + d.cars,
						motorcycles: current.motorcycles + d.motorcycles,
						buses: current.buses + d.buses,
						trucks: current.trucks + d.trucks,
						bikes: current.bikes + d.bikes
					});
				} else {
					map.set(key, {
						cars: d.cars,
						motorcycles: d.motorcycles,
						buses: d.buses,
						trucks: d.trucks,
						bikes: d.bikes
					});
				}
			}

			return Array.from(map.entries()).map(([key, value]) => ({
				date: moment(key, 'DD-MM').toDate(),
				...value
			}));
		}

		if (span === 'monthly') {
			const lastMonth = new Date();
			lastMonth.setDate(lastMonth.getDate() - 29);
			const map: Map<string, Omit<VehicleChartData, 'date'>> = new Map();
			for (let i = 29; i >= 0; i--) {
				const now = new Date();
				now.setDate(now.getDate() - i);
				map.set(moment(now).format('DD-MM-YYYY'), {
					cars: 0,
					motorcycles: 0,
					buses: 0,
					trucks: 0,
					bikes: 0
				});
			}

			const filtered = res.filter((d) => new Date(d.date) >= lastMonth);
			for (const d of filtered) {
				const key = moment(d.date).format('DD-MM-YYYY');
				if (map.has(key)) {
					const current = map.get(key)!;
					map.set(key, {
						cars: current.cars + d.cars,
						motorcycles: current.motorcycles + d.motorcycles,
						buses: current.buses + d.buses,
						trucks: current.trucks + d.trucks,
						bikes: current.bikes + d.bikes
					});
				} else {
					map.set(key, {
						cars: d.cars,
						motorcycles: d.motorcycles,
						buses: d.buses,
						trucks: d.trucks,
						bikes: d.bikes
					});
				}
			}

			return Array.from(map.entries()).map(([key, value]) => ({
				date: moment(key, 'DD-MM-YYYY').toDate(),
				...value
			}));
		}

		if (span === 'yearly') {
			const lastYear = new Date();
			lastYear.setFullYear(lastYear.getFullYear() - 1);
			const map: Map<string, Omit<VehicleChartData, 'date'>> = new Map();
			for (let i = 11; i >= 0; i--) {
				const now = new Date();
				now.setMonth(now.getMonth() - i);
				map.set(moment(now).format('MM-YYYY'), {
					cars: 0,
					motorcycles: 0,
					buses: 0,
					trucks: 0,
					bikes: 0
				});
			}

			const filtered = res.filter((d) => new Date(d.date) >= lastYear);
			for (const d of filtered) {
				const key = moment(d.date).format('MM-YYYY');
				if (map.has(key)) {
					const current = map.get(key)!;
					map.set(key, {
						cars: current.cars + d.cars,
						motorcycles: current.motorcycles + d.motorcycles,
						buses: current.buses + d.buses,
						trucks: current.trucks + d.trucks,
						bikes: current.bikes + d.bikes
					});
				} else {
					map.set(key, {
						cars: d.cars,
						motorcycles: d.motorcycles,
						buses: d.buses,
						trucks: d.trucks,
						bikes: d.bikes
					});
				}
			}

			return Array.from(map.entries()).map(([key, value]) => ({
				date: moment(key, 'MM-YYYY').toDate(),
				...value
			}));
		}

		return [];
	}

	const load = async () => {
		loading = true;
		const { data: res, error } = await client.query<
			VehicleAnalyticsQuery,
			VehicleAnalyticsQueryVariables
		>(VEHICLE_ANALYTICS, {
			span: getSpan(span),
			cctvId: cctvId === 'all' ? null : cctvId
		});
		if (error) {
			toast.error(error.message);
			return;
		}

		if (!res) {
			toast.error('Failed to get vehicle analytics');
			return;
		}

		data = processData(res.vehicleChart);
		loading = false;
	};

	$effect(() => {
		load();
	});
</script>

<VehicleChart {span} {data} {loading} />
<br />
<VehicleCapture />
