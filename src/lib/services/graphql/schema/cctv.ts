import { graphql } from '../__generated__';

export const CCTV_ID_NAMES = graphql(`
	query CctvIdNames {
		cctvs {
			id
			name
		}
	}
`);

export const ALL_CCTVS = graphql(`
	query AllCctvs {
		cctvs {
			id
			name
			description
			rtsp
			status
		}
	}
`);

export const ADD_CCTV = graphql(`
	mutation AddCctv($name: String!, $description: String, $rtsp: String!) {
		addCctv(name: $name, description: $description, rtsp: $rtsp) {
			id
			name
			description
			rtsp
			status
		}
	}
`);

export const DELETE_CCTV = graphql(`
	mutation DeleteCctv($id: Id!) {
		deleteCctv(id: $id)
	}
`);

export const UPDATE_CCTV = graphql(`
	mutation UpdateCctv($id: Id!, $name: String!, $description: String, $rtsp: String!) {
		updateCctv(id: $id, name: $name, description: $description, rtsp: $rtsp)
	}
`);
