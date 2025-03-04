<script lang="ts">
	import * as Input from '@/components/custom/input';
	import { t } from '@/translations';
	import CardLayout from './card-layout.svelte';
	import Button from '@/components/ui/button/button.svelte';

	type Props = {
		step: number;
	};

	let { step = $bindable(1) }: Props = $props();

	const email = Input.createInput('email', 'email', $t('common.placeholder.email'), '');
	let emailValid = email.valid;

	function onclick() {
		step += 1;
	}
</script>

<CardLayout
	title={$t('forgot-password.step.email.title')}
	description={$t('forgot-password.step.email.description')}
>
	<Input.Root context={email}>
		<Input.Label>
			{$t('common.email')}
		</Input.Label>
		<Input.Email />
		<Input.Error />
	</Input.Root>
	{#snippet footer()}
		<Button class="w-full" disabled={!$emailValid} {onclick}>{$t('common.submit')}</Button>
	{/snippet}
</CardLayout>
