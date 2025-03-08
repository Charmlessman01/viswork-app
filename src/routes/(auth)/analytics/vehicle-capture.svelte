<script lang="ts">
	import * as Card from '@/components/ui/card';
	import { useGraphqlContext } from '@/context/graphql';
	import { t } from '@/translations';
	import type { Detection } from '@/components/custom/table';
	import CapturedDetectionTable from '@/components/custom/table/captured-detection-table.svelte';
	import { DETECTIONS, TOTAL_DETECTIONS } from '@/services/graphql/schema/analytics';
	import { toast } from 'svelte-sonner';
	import type {
		TotalDetectionsQuery,
		DetectionsQuery,
		TotalDetectionsQueryVariables
	} from '@/services/graphql/__generated__/graphql';
	import DatePicker from '@/components/custom/others/date-picker.svelte';
	import { type DateValue } from '@internationalized/date';

	const { client } = useGraphqlContext();
	const classes = ['car', 'motorcycle', 'bus', 'truck', 'bike'];
	const limit = 10;
	let count = $state(0);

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
			count = 0;
			return;
		}

		if (!data) {
			toast.error('Failed to get total detections');
			count = 0;
			return;
		}

		count = data.totalDetections;
	};

	$effect(() => {
		if (date) {
			const startDate = new Date();
			startDate.setDate(date.day);
			startDate.setMonth(date.month - 1);
			startDate.setFullYear(date.year);
			startDate.setHours(0, 0, 0, 0);
			const endDate = new Date(startDate);
			endDate.setHours(23, 59, 59, 0);
			refreshTotalPage(startDate, endDate);
		}
	});

	$effect(() => {
		if (date) {
			const startDate = new Date();
			startDate.setDate(date.day);
			startDate.setMonth(date.month - 1);
			startDate.setFullYear(date.year);
			startDate.setHours(0, 0, 0, 0);
			const endDate = new Date(startDate);
			endDate.setHours(23, 59, 59, 0);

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
		<CapturedDetectionTable {data} bind:page {count} />
	</Card.Content>
</Card.Root>
