<script lang="ts">
	import * as Card from '@/components/ui/card';
	import type { Detection } from '@/components/custom/table';
	import { t } from '@/translations';
	import CapturedDetectionTable from '@/components/custom/table/captured-detection-table.svelte';

	type Props = {
		selectedCctv: string;
		data: Record<string, Detection[]>;
	};

	let { selectedCctv, data }: Props = $props();

	let records: Detection[] = $derived(
		selectedCctv === 'all' ? Object.values(data).flat() : data[selectedCctv] || []
	);

	let count = $derived(records.length);
	let page = $state(1);
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>
			{$t('streaming.records')}
		</Card.Title>
	</Card.Header>
	<Card.Content>
		<CapturedDetectionTable data={records} bind:page {count} />
	</Card.Content>
</Card.Root>
