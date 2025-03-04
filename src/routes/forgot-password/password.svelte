<script lang="ts">
	import * as Input from '@/components/custom/input';
	import CardLayout from './card-layout.svelte';
	import { t } from '@/translations';
	import { get } from 'svelte/store';
	import Button from '@/components/ui/button/button.svelte';

	type Props = {
		step: number;
	};

	let { step = $bindable(1) }: Props = $props();

	let password = Input.createInput('password', 'password', $t('common.placeholder.password'), '');
	let passwordValid = password.valid;
	let passwordConfirm = Input.createInput(
		'passwordConfirm',
		'confirm-password',
		$t('common.placeholder.password-confirm'),
		''
	);
	let passwordConfirmValid = passwordConfirm.valid;

	function onclick() {
		step += 1;
	}
</script>

<CardLayout
	title={$t('forgot-password.step.password.title')}
	description={$t('forgot-password.step.password.description')}
>
	<Input.Root context={password}>
		<Input.Label>
			{$t('common.password')}
		</Input.Label>
		<Input.Password />
		<Input.Error />
	</Input.Root>
	<Input.Root context={passwordConfirm}>
		<Input.Label>
			{$t('common.confirm-password')}
		</Input.Label>
		<Input.Password
			customValidator={(value: string) =>
				get(password.value) === value ? [] : [$t('error.passwords_do_not_match')]}
		/>
		<Input.Error />
	</Input.Root>
	{#snippet footer()}
		<Button {onclick} disabled={!passwordValid || !passwordConfirmValid}
			>{$t('common.submit')}</Button
		>
	{/snippet}
</CardLayout>
