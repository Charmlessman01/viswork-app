<script lang="ts">
	import * as Input from '@/components/custom/input';
	import Button from '@/components/ui/button/button.svelte';
	import { useAuthContext } from '@/context/auth';
	import { useGraphqlContext } from '@/context/graphql';
	import type {
		ChangeUserNameMutation,
		ChangeUserNameMutationVariables
	} from '@/services/graphql/__generated__/graphql';
	import { CHANGE_USER_NAME } from '@/services/graphql/schema/users';
	import { t } from '@/translations';
	import { toast } from 'svelte-sonner';
	import { get } from 'svelte/store';

	const { me } = useAuthContext();
	const { client } = useGraphqlContext();

	const name = Input.createInput('name', 'name', $t('common.placeholder.name'), me.data.name || '');
	let nameValid = name.valid;
	let nameValue = name.value;
	let edit = $state(false);

	const nameValidator = (value: string) => {
		if (!value) {
			return [$t('error.name_required')];
		}
		return [];
	};

	const save = async () => {
		edit = false;
		if (get(nameValue) === me.data.name) return;

		const id = toast.loading($t('profile.saving'));
		const { error } = await client.mutation<
			ChangeUserNameMutation,
			ChangeUserNameMutationVariables
		>(CHANGE_USER_NAME, { name: get(nameValue) });

		if (error) {
			toast.error(error.message, { id });
		} else {
			toast.success($t('profile.saved'), { id });
			window.location.reload();
		}
	};
</script>

<div class="flex w-2/3 items-center gap-4">
	<div class="flex-1">
		<Input.Root context={name}>
			<Input.Base validator={{ validate: nameValidator }} disabled={!edit} />
			<Input.Error />
		</Input.Root>
	</div>
	{#if !edit}
		<Button variant="outline" onclick={() => (edit = true)}>
			{$t('profile.change')}
		</Button>
	{:else}
		<Button variant="outline" disabled={!nameValid} onclick={save}>
			{$t('common.save')}
		</Button>
	{/if}
</div>
