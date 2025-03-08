<script lang="ts">
	import * as Input from '@/components/custom/input';
	import type { EditSubmitButtonProps } from '@/components/custom/table';
	import { useGraphqlContext } from '@/context/graphql';
	import type {
		UpdateUserMutation,
		AllRolesQuery,
		AllUsersQuery,
		Role,
		UpdateUserMutationVariables
	} from '@/services/graphql/__generated__/graphql';
	import { onMount, type Snippet } from 'svelte';
	import { t } from '@/translations';
	import { ZERO_ID } from '@/const';
	import { ALL_ROLES } from '@/services/graphql/schema/roles';
	import { toast } from 'svelte-sonner';
	import { UPDATE_USER } from '@/services/graphql/schema/users';
	import { get } from 'svelte/store';

	type Props = {
		user: AllUsersQuery['users'][number];
		submit: Snippet<[EditSubmitButtonProps]>;
	};

	let { user, submit }: Props = $props();
	const { client } = useGraphqlContext();
	let roles = $state<Role[]>([]);
	let items = $derived(
		roles
			.filter((role) => role.id !== ZERO_ID)
			.map((role) => ({ label: role.name, value: role.id }))
	);

	const loadRoles = async () => {
		const { data: res, error } = await client.query<AllRolesQuery>(ALL_ROLES, {});
		if (error) {
			toast.error(error.message);
			return;
		}

		if (!res) {
			toast.error('Failed to get roles');
			return;
		}

		roles = res.roles;
	};

	onMount(loadRoles);

	const email = Input.createInput('email', 'email', $t('common.placeholder.email'), user.email);
	let emailValid = email.valid;
	let emailValue = email.value;

	const name = Input.createInput('name', 'name', $t('user.placeholder.name'), user.data.name || '');
	let nameValid = name.valid;
	let nameValue = name.value;

	const role = Input.createInput('role', 'role', $t('user.placeholder.role'), user.data.role.id);
	let roleValid = role.valid;
	let roleValue = role.value;

	const hidden = Input.createInput(
		'hidden',
		'hidden',
		$t('common.hidden'),
		user.hidden ? 'yes' : 'no'
	);
	let hiddenValue = hidden.value;

	let same = $derived.by(
		() =>
			$emailValue === user.email &&
			$nameValue === user.data.name &&
			$roleValue === user.data.role.id &&
			$hiddenValue === (user.hidden ? 'yes' : 'no')
	);

	const nameValidator = (value: string) => {
		if (!value) {
			return [$t('user.error.nameRequired')];
		}
		return [];
	};

	const save = async () => {
		const emailValue = get(email.value);
		const nameValue = get(name.value);
		const roleValue = get(role.value);
		const hiddenValue = get(hidden.value);

		if (
			emailValue === user.email &&
			nameValue === user.data.name &&
			roleValue === user.data.role.id &&
			hiddenValue === (user.hidden ? 'yes' : 'no')
		) {
			return;
		}

		const { error } = await client.mutation<UpdateUserMutation, UpdateUserMutationVariables>(
			UPDATE_USER,
			{
				id: user.id,
				email: emailValue,
				name: nameValue,
				roleId: roleValue,
				hidden: hiddenValue === 'yes'
			}
		);

		if (error) {
			toast.error(error.message);
			return;
		}

		toast.success($t('user.updated'));
		window.location.reload();
	};
</script>

<Input.Root context={email}>
	<Input.Label>
		{$t('common.email')}
	</Input.Label>
	<Input.Email />
	<Input.Error />
</Input.Root>
<Input.Root context={name}>
	<Input.Label>
		{$t('user.name')}
	</Input.Label>
	<Input.Base validator={{ validate: nameValidator }} />
	<Input.Error />
</Input.Root>
<Input.Root context={role}>
	<Input.Label>
		{$t('user.role')}
	</Input.Label>
	<Input.Select {items} required />
	<Input.Error />
</Input.Root>
{#if user.hidden}
	<Input.Root context={hidden}>
		<Input.Label>
			{$t('common.hidden')}
		</Input.Label>
		<Input.Select
			items={[
				{ label: $t('common.yes'), value: 'yes' },
				{ label: $t('common.no'), value: 'no' }
			]}
		/>
		<Input.Error />
	</Input.Root>
{/if}
{@render submit({
	text: $t('common.save'),
	onclick: save,
	disabled: !$emailValid || !$nameValid || !$roleValid || same
})}
