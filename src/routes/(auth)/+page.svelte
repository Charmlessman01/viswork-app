<script lang="ts">
	import * as Layout from '@/components/layout';
	import { useGraphqlContext } from '@/context/graphql';
	import { Permission, type DashboardStatsQuery } from '@/services/graphql/__generated__/graphql';
	import { DASHBOARD_STATS } from '@/services/graphql/schema/dashboard';
	import { t } from '@/translations';
	import { onMount } from 'svelte';
	import { toast } from 'svelte-sonner';
	import DashboardCard from './dashboard-card.svelte';
	import { Bike, Car, PersonStanding, TriangleAlert } from 'lucide-svelte';
	import DashboardChart from './dashboard-chart.svelte';
	import { IsMobile } from '@/hooks/is-mobile.svelte';

	let carTotal = $state(0);
	let carGrowth = $state(0);
	let motorcycleTotal = $state(0);
	let motorcycleGrowth = $state(0);
	let personTotal = $state(0);
	let personGrowth = $state(0);
	let violationTotal = $state(0);
	let violationGrowth = $state(0);

	const { client } = useGraphqlContext();
	const isMobile = new IsMobile();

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
		motorcycleTotal = data.dashboardStats.motorcycleThisMonth;
		motorcycleGrowth = data.dashboardStats.motorcycleGrowth;
		personTotal = data.dashboardStats.personThisMonth;
		personGrowth = data.dashboardStats.personGrowth;
		violationTotal = data.dashboardStats.violationThisMonth;
		violationGrowth = data.dashboardStats.violationGrowth;
	});
</script>

<Layout.Content
	title={$t('common.dashboard')}
	scrollable={isMobile.current}
	permissions={[Permission.Dashboard]}
>
	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
		<DashboardCard name={$t('common.car')} value={carTotal} growth={carGrowth} icon={Car} />
		<DashboardCard
			name={$t('common.motorcycle')}
			value={motorcycleTotal}
			growth={motorcycleGrowth}
			icon={Bike}
		/>
		<DashboardCard
			name={$t('common.person')}
			value={personTotal}
			growth={personGrowth}
			icon={PersonStanding}
		/>
		<DashboardCard
			name={$t('common.violation')}
			value={violationTotal}
			growth={violationGrowth}
			icon={TriangleAlert}
		/>
	</div>
	<br />
	<DashboardChart />
</Layout.Content>
