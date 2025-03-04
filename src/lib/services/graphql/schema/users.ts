import { graphql } from '../__generated__';

export const ME = graphql(`
	query Me {
		me {
			id
			email
			hidden
			data {
				avatarId
				name
				role {
					id
					name
					permissions
				}
			}
		}
	}
`);
