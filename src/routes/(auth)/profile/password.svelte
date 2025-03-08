<script lang="ts">
	import * as Input from '@/components/custom/input';
	import * as AlertDialog from '@/components/ui/alert-dialog';
	import Button, { buttonVariants } from '@/components/ui/button/button.svelte';
	import { useGraphqlContext } from '@/context/graphql';
	import type {
		ChangeUserPasswordMutation,
		ChangeUserPasswordMutationVariables
	} from '@/services/graphql/__generated__/graphql';
	import { CHANGE_USER_PASSWORD } from '@/services/graphql/schema/users';
	import { t } from '@/translations';
	import { cn } from '@/utils';
	import { toast } from 'svelte-sonner';
	import { get } from 'svelte/store';

	const { client } = useGraphqlContext();

	const password = Input.createInput('password', 'password', $t('common.placeholder.password'), '');
	let passwordValid = password.valid;

	const newPassword = Input.createInput(
		'newPassword',
		'new-password',
		$t('common.placeholder.new-password'),
		''
	);
	let newPasswordValid = newPassword.valid;

	const confirmPassword = Input.createInput(
		'confirmPassword',
		'confirm-password',
		$t('common.placeholder.confirm-new-password'),
		''
	);
	let confirmPasswordValid = confirmPassword.valid;

	const confirmValidate = (value: string) => {
		if (value !== get(newPassword.value)) {
			return [$t('error.passwords_do_not_match')];
		}
		return [];
	};

	const save = async () => {
		const id = toast.loading($t('profile.saving'));
		const { error } = await client.mutation<
			ChangeUserPasswordMutation,
			ChangeUserPasswordMutationVariables
		>(CHANGE_USER_PASSWORD, { password: get(password.value), newPassword: get(newPassword.value) });

		if (error) {
			toast.error(error.message, { id });
			return;
		}

		toast.success($t('profile.saved'), { id });
		window.location.reload();
	};
</script>

<div class="flex w-2/3 items-center gap-4">
	<AlertDialog.Root>
		<AlertDialog.Trigger class={cn(buttonVariants({ variant: 'outline' }))}>
			{$t('profile.change')}
		</AlertDialog.Trigger>
		<AlertDialog.Content>
			<AlertDialog.Header>
				<AlertDialog.Title>{$t('profile.password.title')}</AlertDialog.Title>
			</AlertDialog.Header>
			<Input.Root context={password}>
				<Input.Label>{$t('common.password')}</Input.Label>
				<Input.Password />
				<Input.Error />
			</Input.Root>
			<Input.Root context={newPassword}>
				<Input.Label>{$t('common.new-password')}</Input.Label>
				<Input.Password />
				<Input.Error />
			</Input.Root>
			<Input.Root context={confirmPassword}>
				<Input.Label>{$t('common.confirm-new-password')}</Input.Label>
				<Input.Password customValidator={confirmValidate} />
				<Input.Error />
			</Input.Root>
			<AlertDialog.Footer>
				<AlertDialog.Action>
					{#snippet child({ props })}
						<Button
							{...props}
							onclick={save}
							disabled={!$passwordValid || !$newPasswordValid || !$confirmPasswordValid}
						>
							{$t('common.save')}
						</Button>
					{/snippet}
				</AlertDialog.Action>
				<AlertDialog.Cancel>{$t('common.cancel')}</AlertDialog.Cancel>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Root>
</div>
