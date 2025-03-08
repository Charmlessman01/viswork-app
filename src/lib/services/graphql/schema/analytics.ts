import { graphql } from '../__generated__';

export const VEHICLE_ANALYTICS = graphql(`
	query VehicleAnalytics($span: AnalyticsSpan!, $cctvId: Id!) {
		vehicleChart(span: $span, cctvId: $cctvId) {
			date
			cars
			motorcycles
			buses
			trucks
			bikes
		}
	}
`);

export const CROWD_ANALYTICS = graphql(`
	query CrowdAnalytics($span: AnalyticsSpan!, $cctvId: Id!) {
		crowdChart(span: $span, cctvId: $cctvId) {
			date
			unknown
			male
			female
		}
	}
`);

export const TOTAL_DETECTIONS = graphql(`
	query TotalDetections($classes: [String!]!, $startDate: DateTime!, $endDate: DateTime!) {
		totalDetections(classes: $classes, startDate: $startDate, endDate: $endDate)
	}
`);

export const DETECTIONS = graphql(`
	query Detections(
		$classes: [String!]!
		$limit: Int
		$offset: Int
		$startDate: DateTime!
		$endDate: DateTime!
	) {
		detections(
			classes: $classes
			limit: $limit
			offset: $offset
			startDate: $startDate
			endDate: $endDate
		) {
			id
			class
			timestamp
			cctv {
				name
			}
		}
	}
`);
