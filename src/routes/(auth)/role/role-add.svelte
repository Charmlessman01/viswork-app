<script lang="ts">
	import * as Input from '@/components/custom/input';
	import type { AddButtonProps } from '@/components/custom/table';
	import { useGraphqlContext } from '@/context/graphql';
	import {
		type AddRoleMutation,
		Permission,
		type AddRoleMutationVariables,
		type Role
	} from '@/services/graphql/__generated__/graphql';
	import { ADD_ROLE } from '@/services/graphql/schema/roles';
	import { t } from '@/translations';
	import type { Snippet } from 'svelte';
	import { toast } from 'svelte-sonner';
	import { get } from 'svelte/store';

	type Props = {
		addButton: Snippet<[AddButtonProps]>;
		finish: (role: Role) => void;
	};

	let { addButton, finish }: Props = $props();

	const { client } = useGraphqlContext();

	const name = Input.createInput('name', 'name', $t('role.placeholder.name'), '');
	let nameValid = name.valid;
	const description = Input.createInput(
		'description',
		'description',
		$t('role.placeholder.description'),
		''
	);

	const permissions = Input.createInput(
		'permissions',
		'permissions',
		$t('role.placeholder.permissions'),
		[]
	);
	let permissionsValid = permissions.valid;

	const permissionsItems = Object.values(Permission).map((permission) => ({
		label: permission,
		value: permission
	}));

	const nameValidator = (value: string) => {
		if (!value) {
			return [$t('error.name_required')];
		}
		return [];
	};

	const permissionsValidator = (value: string[]) => {
		if (!value.length) {
			return [$t('error.permissions_required')];
		}
		return [];
	};

	const submit = async (close: () => void) => {
		const id = toast.loading($t('role.adding'));
		const { data, error } = await client.mutation<AddRoleMutation, AddRoleMutationVariables>(
			ADD_ROLE,
			{
				name: get(name.value),
				description: get(description.value),
				permissions: get(permissions.value)
			}
		);
		if (error) {
			toast.error(error.message, { id });
			return;
		}
		toast.success($t('role.added'), { id });
		close();
		if (data) {
			finish(data.createRole);
		}
	};
</script>

<Input.Root context={name}>
	<Input.Label>{$t('role.name')}</Input.Label>
	<Input.Base validator={{ validate: nameValidator }} />
	<Input.Error />
</Input.Root>
<Input.Root context={description}>
	<Input.Label>{$t('role.description')}</Input.Label>
	<Input.Base validator={{ validate: (value) => [] }} />
	<Input.Error />
</Input.Root>
<Input.Root context={permissions}>
	<Input.Label>{$t('role.permissions')}</Input.Label>
	<Input.MultiSelect items={permissionsItems} validator={{ validate: permissionsValidator }} />
	<Input.Error />
</Input.Root>
{@render addButton({
	onclick: submit,
	text: $t('common.save'),
	disabled: !$nameValid || !$permissionsValid
})}
