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
