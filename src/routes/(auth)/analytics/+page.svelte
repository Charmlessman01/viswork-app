<script lang="ts">
	import * as Layout from '@/components/layout';
	import { Permission, type CctvIdNamesQuery } from '@/services/graphql/__generated__/graphql';
	import { t } from '@/translations';
	import CategorySelector from './category-selector.svelte';
	import Button from '@/components/ui/button/button.svelte';
	import { FileDown } from 'lucide-svelte';
	import SpanSelector from './span-selector.svelte';
	import VehicleAnalytics from './vehicle-analytics.svelte';
	import { useGraphqlContext } from '@/context/graphql';
	import { onMount } from 'svelte';
	import { CCTV_ID_NAMES } from '@/services/graphql/schema/cctv';
	import { toast } from 'svelte-sonner';
	import CctvSelector from './cctv-selector.svelte';

	let category = $state('vehicle');
	let span = $state('daily');
	let cctvId = $state('all');
	let cctvs: { id: string; name: string }[] = $state([]);

	const { client } = useGraphqlContext();

	onMount(async () => {
		const { data, error } = await client.query<CctvIdNamesQuery>(CCTV_ID_NAMES, {});
		if (error) {
			toast.error(error.message);
			return;
		}

		if (!data) {
			toast.error('Failed to get cctv ids and names');
			return;
		}

		cctvs = data.cctvs;
	});
</script>

<Layout.Content
	title={$t('common.analytics')}
	scrollable
	permissions={[Permission.Analytics, Permission.CctvRead]}
>
	<div class="flex items-center justify-between p-1">
		<CategorySelector bind:category />
		<div class="flex items-center gap-2">
			<Button variant="outline">
				<FileDown class="size-4" />
				<span>{$t('common.download')}</span>
			</Button>
            <CctvSelector bind:cctvId {cctvs} />
			<SpanSelector bind:span />
		</div>
	</div>
	<br />
	{#if category === 'vehicle'}
		<VehicleAnalytics {span} {cctvId} />
	{/if}
</Layout.Content>
