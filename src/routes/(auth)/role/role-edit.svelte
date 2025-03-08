<script lang="ts">
	import * as Input from '@/components/custom/input';
	import type { EditSubmitButtonProps } from '@/components/custom/table';
	import { useGraphqlContext } from '@/context/graphql';
	import {
		Permission,
		type UpdateRoleMutation,
		type Role,
		type UpdateRoleMutationVariables
	} from '@/services/graphql/__generated__/graphql';
	import { UPDATE_ROLE } from '@/services/graphql/schema/roles';
	import { t } from '@/translations';
	import type { Snippet } from 'svelte';
	import { toast } from 'svelte-sonner';
	import { get } from 'svelte/store';

	type Props = {
		role: Role;
		submit: Snippet<[EditSubmitButtonProps]>;
	};

	let { role, submit }: Props = $props();
	const { client } = useGraphqlContext();

	const name = Input.createInput('name', 'name', $t('role.placeholder.name'), role.name);
	let nameValid = name.valid;
	let nameValue = name.value;

	const description = Input.createInput(
		'description',
		'description',
		$t('role.placeholder.description'),
		role.description
	);
	let descriptionValue = description.value;

	const permissions = Input.createInput(
		'permissions',
		'permissions',
		$t('role.placeholder.permissions'),
		role.permissions
	);
	let permissionsValid = permissions.valid;
	let permissionsValue = permissions.value;

	let same = $derived.by(
		() =>
			$nameValue === role.name &&
			$permissionsValue === role.permissions &&
			$descriptionValue === role.description
	);

	const nameValidator = (value: string) => {
		if (!value) {
			return [$t('error.name_required')];
		}
		return [];
	};

	const permissionsItems = Object.values(Permission).map((permission) => ({
		label: permission,
		value: permission
	}));

	const permissionsValidator = (value: string[]) => {
		if (!value.length) {
			return [$t('error.permissions_required')];
		}
		return [];
	};

	const save = async () => {
		const nameValue = get(name.value);
		const permissionsValue = get(permissions.value);
		const descriptionValue = get(description.value);

		if (
			nameValue === role.name &&
			permissionsValue === role.permissions &&
			descriptionValue === role.description
		) {
			return;
		}

		const { error } = await client.mutation<UpdateRoleMutation, UpdateRoleMutationVariables>(
			UPDATE_ROLE,
			{
				id: role.id,
				name: nameValue,
				description: descriptionValue,
				permissions: permissionsValue
			}
		);

		if (error) {
			toast.error(error.message);
			return;
		}

		toast.success($t('role.updated'));
		window.location.reload();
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
{@render submit({
	text: $t('common.save'),
	onclick: save,
	disabled: !$nameValid || !$permissionsValid || same
})}
