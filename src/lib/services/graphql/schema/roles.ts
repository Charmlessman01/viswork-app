import { graphql } from '../__generated__';

export const ALL_ROLES = graphql(`
	query AllRoles {
		roles {
			id
			name
			description
			permissions
		}
	}
`);

export const ADD_ROLE = graphql(`
	mutation AddRole($name: String!, $description: String, $permissions: [Permission!]!) {
		createRole(name: $name, description: $description, permissions: $permissions) {
			id
			name
			description
			permissions
		}
	}
`);

export const DELETE_ROLE = graphql(`
	mutation DeleteRole($id: Id!) {
		deleteRole(id: $id)
	}
`);

export const UPDATE_ROLE = graphql(`
	mutation UpdateRole(
		$id: Id!
		$name: String!
		$description: String
		$permissions: [Permission!]!
	) {
		updateRole(id: $id, name: $name, description: $description, permissions: $permissions)
	}
`);
