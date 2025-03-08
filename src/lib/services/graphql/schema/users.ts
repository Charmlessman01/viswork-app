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

export const ALL_USERS = graphql(`
	query AllUsers {
		users {
			id
			email
			hidden
			data {
				name
				avatarId
				role {
					id
					name
				}
			}
		}
	}
`);

export const ADD_USER = graphql(`
	mutation AddUser($email: String!, $name: String!, $roleId: Id!, $hidden: Boolean) {
		createUser(email: $email, name: $name, roleId: $roleId, hidden: $hidden) {
			id
			email
			hidden
			data {
				name
				avatarId
				role {
					id
					name
				}
			}
		}
	}
`);

export const DELETE_USER = graphql(`
	mutation DeleteUser($id: Id!) {
		deleteUser(id: $id)
	}
`);

export const UPDATE_USER = graphql(`
	mutation UpdateUser($id: Id!, $email: String, $name: String, $roleId: Id, $hidden: Boolean) {
		updateUser(id: $id, email: $email, name: $name, roleId: $roleId, hidden: $hidden)
	}
`);

export const CHANGE_USER_AVATAR = graphql(`
	mutation changeUserAvatar($file: Upload!) {
		changeUserAvatar(avatar: $file)
	}
`);

export const CHANGE_USER_EMAIL = graphql(`
	mutation changeUserEmail($email: String!) {
		changeUserEmail(email: $email)
	}
`);

export const CHANGE_USER_NAME = graphql(`
	mutation changeUserName($name: String!) {
		changeUserName(name: $name)
	}
`);

export const CHANGE_USER_PASSWORD = graphql(`
	mutation changeUserPassword($password: String!, $newPassword: String!) {
		changeUserPassword(oldPassword: $password, password: $newPassword)
	}
`);
