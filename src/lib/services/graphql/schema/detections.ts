import { graphql } from '../__generated__';

export const DETECTIONS = graphql(`
	subscription DetectionStreams {
		detections {
			id
			class
			timestamp
			cctvId
			cctv {
				name
			}
		}
	}
`);
