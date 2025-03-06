<script lang="ts">
	import * as Card from '@/components/ui/card';
	import * as Input from '@/components/custom/input';
	import { useGraphqlContext } from '@/context/graphql';
	import { t } from '@/translations';
	import type { Detection } from './types';
	import CapturedDetectionTable from '../../../lib/components/custom/table/captured-detection-table.svelte';
	import { DETECTIONS, TOTAL_DETECTIONS } from '@/services/graphql/schema/analytics';
	import { toast } from 'svelte-sonner';
	import type {
		TotalDetectionsQuery,
		DetectionsQuery,
		TotalDetectionsQueryVariables
	} from '@/services/graphql/__generated__/graphql';
	import DatePicker from '@/components/custom/others/date-picker.svelte';
	import { type DateValue, now } from '@internationalized/date';

	const { client } = useGraphqlContext();
	const classes = ['car', 'motorcycle', 'bus', 'truck', 'bike'];
	const limit = 10;
	let totalPage = $state(0);

	let data: Detection[] = $state([]);
	let search = $state('');
	let date: DateValue | undefined = $state(undefined);
	let page = $state(1);

	const load = async (startDate: Date, endDate: Date, limit: number, offset: number) => {
		const { data: detections, error } = await client.query<DetectionsQuery>(DETECTIONS, {
			classes,
			startDate,
			endDate,
			limit,
			offset
		});
		if (error) {
			toast.error(error.message);
			return;
		}

		if (!detections) {
			toast.error('Failed to get detections');
			return;
		}

		data = detections.detections.map((d) => ({
			class: d.class,
			id: d.id,
			timestamp: new Date(d.timestamp),
			cctv: d.cctv?.name || 'Unknown'
		}));
	};

	const refreshTotalPage = async (startDate: Date, endDate: Date) => {
		const { data, error } = await client.query<TotalDetectionsQuery, TotalDetectionsQueryVariables>(
			TOTAL_DETECTIONS,
			{
				classes,
				startDate,
				endDate
			}
		);

		if (error) {
			toast.error(error.message);
			totalPage = 0;
			return;
		}

		if (!data) {
			toast.error('Failed to get total detections');
			totalPage = 0;
			return;
		}

		totalPage = Math.ceil(data.totalDetections / limit);
	};

	$effect(() => {
		if (date) {
			const startDate = date.toDate('utc');
			startDate.setUTCHours(0, 0, 0, 0);
			const endDate = new Date(startDate);
			endDate.setUTCHours(23, 59, 59, 999);
			refreshTotalPage(startDate, endDate);
		}
	});

	$effect(() => {
		if (date) {
			const startDate = date.toDate('utc');
			startDate.setUTCHours(0, 0, 0, 0);
			const endDate = new Date(startDate);
			endDate.setUTCHours(23, 59, 59, 999);
			
			const offset = page >= 1 ? (page - 1) * limit : 0;
			load(startDate, endDate, limit, offset);
		}
	});
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{$t('analytics.vehicleCapture')}</Card.Title>
		<Card.Description>{$t('analytics.vehicleCaptureDescription')}</Card.Description>
		<br />
		<div class="flex w-full items-center justify-end">
			<DatePicker bind:value={date} placeholder={$t('common.selectDate')} />
		</div>
	</Card.Header>
	<Card.Content>
		<CapturedDetectionTable {data} {totalPage} bind:page />
	</Card.Content>
</Card.Root>
