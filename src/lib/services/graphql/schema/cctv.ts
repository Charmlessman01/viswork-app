import { graphql } from '../__generated__';

export const CCTV_ID_NAMES = graphql(`
	query CctvIdNames {
		cctvs {
			id
			name
		}
	}
`);
