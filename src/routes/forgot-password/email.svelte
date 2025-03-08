<script lang="ts">
	import * as Input from '@/components/custom/input';
	import { t } from '@/translations';
	import CardLayout from './card-layout.svelte';
	import Button from '@/components/ui/button/button.svelte';
	import PublicApi from '@/services/api/public-api';
	import { get } from 'svelte/store';
	import { toast } from 'svelte-sonner';

	type Props = {
		step: number;
		csrf: string;
		email: string;
		token: string;
	};

	let {
		step = $bindable(1),
		csrf,
		email: value = $bindable(''),
		token = $bindable('')
	}: Props = $props();
	const api = new PublicApi();
	const email = Input.createInput('email', 'email', $t('common.placeholder.email'), '');
	let emailValid = email.valid;

	async function onclick() {
		const res = await api.forgotPassword(get(email.value), csrf);
		console.log(res);
		if ('error' in res) return toast.error(res.error);
		value = get(email.value);
		token = res.data.token;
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
