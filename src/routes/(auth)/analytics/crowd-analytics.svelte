<script lang="ts">
	import { useGraphqlContext } from '@/context/graphql';
	import {
		AnalyticsSpan,
		type CrowdAnalyticsQuery,
		type CrowdAnalyticsQueryVariables
	} from '@/services/graphql/__generated__/graphql';
	import { CROWD_ANALYTICS } from '@/services/graphql/schema/analytics';
	import moment from 'moment';
	import { toast } from 'svelte-sonner';
	import type { CrowdChartData } from './types';
	import CrowdChart from './crowd-chart.svelte';
	import CrowdCapture from './crowd-capture.svelte';

	type Props = {
		span: string;
		cctvId: string;
	};

	let { span, cctvId }: Props = $props();
	const { client } = useGraphqlContext();
	let data: CrowdChartData[] = $state([]);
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

	function processData(res: CrowdAnalyticsQuery['crowdChart']): CrowdChartData[] {
		if (span === 'daily') {
			const lastDay = new Date();
			lastDay.setDate(lastDay.getDate() - 1);
			const map: Map<string, Omit<CrowdChartData, 'date'>> = new Map();
			for (let i = 24; i >= 0; i--) {
				const now = new Date();
				now.setHours(now.getHours() - i);
				map.set(moment(now).format('DD-MM HH'), {
					male: 0,
					female: 0,
					unknown: 0
				});
			}

			const filtered = res.filter((d) => new Date(d.date) >= lastDay);
			for (const d of filtered) {
				const key = moment(d.date).format('DD-MM HH');
				if (map.has(key)) {
					const current = map.get(key)!;
					map.set(key, {
						male: current.male + d.male,
						female: current.female + d.female,
						unknown: current.unknown + d.unknown
					});
				} else {
					map.set(key, {
						male: d.male,
						female: d.female,
						unknown: d.unknown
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
			const map: Map<string, Omit<CrowdChartData, 'date'>> = new Map();
			for (let i = 6; i >= 0; i--) {
				const now = new Date();
				now.setDate(now.getDate() - i);
				map.set(moment(now).format('DD-MM'), {
					male: 0,
					female: 0,
					unknown: 0
				});
			}

			const filtered = res.filter((d) => new Date(d.date) >= lastWeek);
			for (const d of filtered) {
				const key = moment(d.date).format('DD-MM');
				if (map.has(key)) {
					const current = map.get(key)!;
					map.set(key, {
						male: current.male + d.male,
						female: current.female + d.female,
						unknown: current.unknown + d.unknown
					});
				} else {
					map.set(key, {
						male: d.male,
						female: d.female,
						unknown: d.unknown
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
			const map: Map<string, Omit<CrowdChartData, 'date'>> = new Map();
			for (let i = 29; i >= 0; i--) {
				const now = new Date();
				now.setDate(now.getDate() - i);
				map.set(moment(now).format('DD-MM-YYYY'), {
					male: 0,
					female: 0,
					unknown: 0
				});
			}

			const filtered = res.filter((d) => new Date(d.date) >= lastMonth);
			for (const d of filtered) {
				const key = moment(d.date).format('DD-MM-YYYY');
				if (map.has(key)) {
					const current = map.get(key)!;
					map.set(key, {
						male: current.male + d.male,
						female: current.female + d.female,
						unknown: current.unknown + d.unknown
					});
				} else {
					map.set(key, {
						male: d.male,
						female: d.female,
						unknown: d.unknown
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
			const map: Map<string, Omit<CrowdChartData, 'date'>> = new Map();
			for (let i = 11; i >= 0; i--) {
				const now = new Date();
				now.setMonth(now.getMonth() - i);
				map.set(moment(now).format('MM-YYYY'), {
					male: 0,
					female: 0,
					unknown: 0
				});
			}

			const filtered = res.filter((d) => new Date(d.date) >= lastYear);
			for (const d of filtered) {
				const key = moment(d.date).format('MM-YYYY');
				if (map.has(key)) {
					const current = map.get(key)!;
					map.set(key, {
						male: current.male + d.male,
						female: current.female + d.female,
						unknown: current.unknown + d.unknown
					});
				} else {
					map.set(key, {
						male: d.male,
						female: d.female,
						unknown: d.unknown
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
			CrowdAnalyticsQuery,
			CrowdAnalyticsQueryVariables
		>(CROWD_ANALYTICS, {
			span: getSpan(span),
			cctvId: cctvId === 'all' ? null : cctvId
		});
		if (error) {
			toast.error(error.message);
			return;
		}

		if (!res) {
			toast.error('Failed to get crowd analytics');
			return;
		}

		data = processData(res.crowdChart);
		loading = false;
	};

	$effect(() => {
		load();
	});
</script>

<CrowdChart {span} {data} {loading} />
<br />
<CrowdCapture />
