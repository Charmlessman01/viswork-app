<script lang="ts">
	import * as Input from '@/components/custom/input';
	import type { AddButtonProps } from '@/components/custom/table';
	import type {
		Role,
		AllRolesQuery,
		AllUsersQuery,
		AddUserMutation,
		AddUserMutationVariables
	} from '@/services/graphql/__generated__/graphql';
	import { onMount, type Snippet } from 'svelte';
	import { t } from '@/translations';
	import { useGraphqlContext } from '@/context/graphql';
	import { ALL_ROLES } from '@/services/graphql/schema/roles';
	import { toast } from 'svelte-sonner';
	import { get } from 'svelte/store';
	import { ADD_USER } from '@/services/graphql/schema/users';
	import { useAuthContext } from '@/context/auth';
	import { ZERO_ID } from '@/const';

	type Props = {
		addButton: Snippet<[AddButtonProps]>;
		finish: (user: AllUsersQuery['users'][number]) => void;
	};

	let { addButton, finish }: Props = $props();
	const { me } = useAuthContext();
	const user = me();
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

	const email = Input.createInput('email', 'email', $t('common.placeholder.email'), '');
	let emailValid = email.valid;

	const name = Input.createInput('name', 'name', $t('user.placeholder.name'), '');
	let nameValid = name.valid;

	const role = Input.createInput('role', 'role', $t('user.placeholder.role'), null);
	let roleValid = role.valid;

	const hidden = Input.createInput('hidden', 'hidden', $t('common.hidden'), 'no');

	const nameValidator = (value: string) => {
		if (!value) {
			return [$t('user.error.nameRequired')];
		}
		return [];
	};

	const submit = async (close: () => void) => {
		const id = toast.loading($t('user.adding'));
		let isHidden = get(hidden.value) === 'yes';
		const { data, error } = await client.mutation<AddUserMutation, AddUserMutationVariables>(
			ADD_USER,
			{
				email: get(email.value),
				name: get(name.value),
				roleId: get(role.value),
				hidden: isHidden
			}
		);
		if (error) {
			toast.error(error.message, { id });
			return;
		}
		if (data) {
			toast.success($t('user.added'), { id });
			finish(data.createUser);
		}

		close();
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
{@render addButton({
	onclick: submit,
	text: $t('common.save'),
	disabled: !$emailValid || !$nameValid || !$roleValid
})}
