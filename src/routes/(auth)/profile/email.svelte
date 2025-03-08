<script lang="ts">
	import * as Input from '@/components/custom/input';
	import Button from '@/components/ui/button/button.svelte';
	import { useAuthContext } from '@/context/auth';
	import { useGraphqlContext } from '@/context/graphql';
	import type {
		ChangeUserEmailMutation,
		ChangeUserEmailMutationVariables
	} from '@/services/graphql/__generated__/graphql';
	import { CHANGE_USER_EMAIL } from '@/services/graphql/schema/users';
	import { t } from '@/translations';
	import { toast } from 'svelte-sonner';
	import { get } from 'svelte/store';

	const { me } = useAuthContext();
	const { client } = useGraphqlContext();

	const email = Input.createInput('email', 'email', $t('common.placeholder.email'), me.email);
	let emailValid = email.valid;
	let emailValue = email.value;
	let edit = $state(false);

	const save = async () => {
		edit = false;
		if (me.email === get(emailValue)) return;

		const id = toast.loading($t('profile.saving'));
		const { error } = await client.mutation<
			ChangeUserEmailMutation,
			ChangeUserEmailMutationVariables
		>(CHANGE_USER_EMAIL, { email: get(email.value) });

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
		<Input.Root context={email}>
			<Input.Email disabled={!edit} />
			<Input.Error />
		</Input.Root>
	</div>
	{#if !edit}
		<Button variant="outline" onclick={() => (edit = true)}>
			{$t('profile.change')}
		</Button>
	{:else}
		<Button variant="outline" disabled={!emailValid} onclick={save}>
			{$t('common.save')}
		</Button>
	{/if}
</div>
