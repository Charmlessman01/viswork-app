<script lang="ts">
	import * as Table from '@/components/custom/table';
	import { useAuthContext } from '@/context/auth';
	import { useGraphqlContext } from '@/context/graphql';
	import {
		type DeleteUserMutation,
		Permission,
		type AllUsersQuery,
		type DeleteUserMutationVariables
	} from '@/services/graphql/__generated__/graphql';
	import { DELETE_USER } from '@/services/graphql/schema/users';
	import { t } from '@/translations';
	import type { Snippet } from 'svelte';
	import { toast } from 'svelte-sonner';
	import UserEdit from './user-edit.svelte';
	import { ZERO_ID } from '@/const';

	type Props = {
		user: AllUsersQuery['users'][number];
		remove: (user: AllUsersQuery['users'][number]) => void;
	};

	const { user, remove }: Props = $props();
	const { me } = useAuthContext();
	const { client } = useGraphqlContext();

	const deleteUser = async () => {
		const { error } = await client.mutation<DeleteUserMutation, DeleteUserMutationVariables>(
			DELETE_USER,
			{ id: user.id }
		);

		if (error) {
			toast.error(error.message);
			return;
		}

		remove(user);
		toast.success($t('user.deleted'));
	};
</script>

{#snippet editForm(submit: Snippet<[Table.EditSubmitButtonProps]>)}
	<UserEdit {user} {submit} />
{/snippet}

<Table.Actions
	edit={user.id !== me.id || user.data.role.id !== ZERO_ID}
	delete={user.id !== me.id}
	permissions={[Permission.UserWrite, Permission.RoleRead]}
>
	{#snippet deleteDialog(dialog)}
		{@render dialog({
			title: $t('user.delete.title'),
			description: $t('user.delete.description', { email: user.email }),
			confirm: deleteUser
		})}
	{/snippet}
	{#snippet editDialog(dialog)}
		{@render dialog({
			title: $t('user.edit.title'),
			children: editForm
		})}
	{/snippet}
</Table.Actions>
