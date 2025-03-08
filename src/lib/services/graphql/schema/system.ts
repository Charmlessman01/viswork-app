import { graphql } from '../__generated__';

export const SYSTEM = graphql(`
	query System {
		system {
			cpu
			gpus
			diskTotal
			diskUsed
			memoryTotal
			memoryUsed
			os
			version
		}
	}
`);
