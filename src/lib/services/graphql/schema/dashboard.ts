import { graphql } from '../__generated__';

export const DASHBOARD_STATS = graphql(`
	query DashboardStats {
		dashboardStats {
			carThisMonth
			carGrowth
			motorcycleThisMonth
			motorcycleGrowth
			personThisMonth
			personGrowth
			violationThisMonth
			violationGrowth
		}
	}
`);

export const DASHBOARD_CHART = graphql(`
	query DashboardChart {
		dashboardChart {
			date
			value	
		}
	}	
`);