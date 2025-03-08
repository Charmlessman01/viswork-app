<script lang="ts">
	import * as Table from '@/components/custom/table';
	import { ZERO_ID } from '@/const';
	import { useGraphqlContext } from '@/context/graphql';
	import {
		type DeleteRoleMutation,
		Permission,
		type DeleteRoleMutationVariables,
		type Role
	} from '@/services/graphql/__generated__/graphql';
	import { DELETE_ROLE } from '@/services/graphql/schema/roles';
	import { t } from '@/translations';
	import { toast } from 'svelte-sonner';
	import RoleEdit from './role-edit.svelte';
	import type { Snippet } from 'svelte';

	type Props = {
		role: Role;
		remove: (role: Role) => void;
	};

	let { role, remove }: Props = $props();

	const { client } = useGraphqlContext();

	const deleteRole = async () => {
		const { error } = await client.mutation<DeleteRoleMutation, DeleteRoleMutationVariables>(
			DELETE_ROLE,
			{ id: role.id }
		);

		if (error) {
			toast.error(error.message);
			return;
		}

		remove(role);
		toast.success($t('role.deleted'));
	};
</script>

{#snippet editForm(submit: Snippet<[Table.EditSubmitButtonProps]>)}
	<RoleEdit {role} {submit} />
{/snippet}

<Table.Actions
	permissions={[Permission.RoleWrite]}
	edit={role.id !== ZERO_ID}
	delete={role.id !== ZERO_ID}
>
	{#snippet deleteDialog(dialog)}
		{@render dialog({
			title: $t('role.delete.title'),
			description: $t('role.delete.description', { name: role.name }),
			confirm: deleteRole
		})}
	{/snippet}
	{#snippet editDialog(dialog)}
		{@render dialog({
			title: $t('role.edit.title'),
			children: editForm
		})}
	{/snippet}
</Table.Actions>
