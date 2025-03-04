<script lang="ts">
	import * as Layout from '@/components/layout';
	import { useGraphqlContext } from '@/context/graphql';
	import type { DashboardStatsQuery } from '@/services/graphql/__generated__/graphql';
	import { DASHBOARD_STATS } from '@/services/graphql/schema/dashboard';
	import { t } from '@/translations';
	import { onMount } from 'svelte';
	import { toast } from 'svelte-sonner';

	let carTotal = $state(0);
	let carGrowth = $state(0);

	const { client } = useGraphqlContext();

	onMount(async () => {
		const { data, error } = await client.query<DashboardStatsQuery>(DASHBOARD_STATS, {});
		if (error) {
			toast.error(error.message);
			return;
		}

		if (!data) {
			toast.error('Failed to get dashboard stats');
			return;
		}

        carTotal = data.dashboardStats.carThisMonth;
        carGrowth = data.dashboardStats.carGrowth;
	});
</script>

<Layout.Content title={$t('common.dashboard')}>
    {carTotal}/{carGrowth}
</Layout.Content>
