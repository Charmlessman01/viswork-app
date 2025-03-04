<script lang="ts">
	import Logo from '@/components/images/logo.svelte';
	import { Button } from '@/components/ui/button';
	import * as Card from '@/components/ui/card';
	import * as Input from '@/components/custom/input';
	import { t } from '@/translations';
	import Footer from './footer.svelte';
	import type { PageProps } from './$types';
	import PublicApi from '@/services/api/public-api';
	import { get } from 'svelte/store';
	import { toast } from 'svelte-sonner';
	import { setCookies } from '@/services/api/actions';

	let { data }: PageProps = $props();
	let csrf = data.csrf;
	const api = new PublicApi();

	const email = Input.createInput('email', 'email', $t('common.placeholder.email'), '');
	let emailValid = email.valid;

	const password = Input.createInput('password', 'password', $t('common.placeholder.password'), '');
	let passwordValid = password.valid;

	const remember = Input.createInput('remember', 'remember', $t('login.remember'), false);

	const submit = async () => {
		const res = await api.login(get(email.value), get(password.value), get(remember.value), csrf);
		if ('error' in res) {
			toast.error(res.error);
			return;
		}

		const setted = await setCookies(
			res.data.access_token,
			res.data.refresh_token,
			get(remember.value)
		);
		if (!setted) {
			toast.error($t('login.error.setCookies'));
			return;
		}

		window.location.href = '/';
	};
</script>

<svelte:head>
	<title>Login</title>
</svelte:head>

<div class="grid h-screen w-screen overflow-hidden xl:grid-cols-2">
	<div class="flex flex-col items-center justify-between px-4 py-8 xl:py-20">
		<Logo placement="login" />
		<div class="flex h-full flex-1 items-center justify-center gap-4 xl:w-1/2">
			<Card.Root class="xl:w-full">
				<Card.Header>
					<Card.Title>{$t('login.title')}</Card.Title>
					<Card.Description>{$t('login.description')}</Card.Description>
				</Card.Header>
				<Card.Content class="grid gap-4">
					<Input.Root context={email}>
						<Input.Label>
							{$t('common.email')}
						</Input.Label>
						<Input.Email />
						<Input.Error />
					</Input.Root>
					<Input.Root context={password}>
						<Input.Label>
							{$t('common.password')}
						</Input.Label>
						<Input.Password />
						<Input.Error />
					</Input.Root>
					<div class="flex items-center justify-between">
						<Input.Root context={remember}>
							<Input.Checkbox>
								{$t('login.remember')}
							</Input.Checkbox>
						</Input.Root>
						<a class="cursor-pointer text-sm text-primary hover:underline" href="/forgot-password">
							{$t('login.forgotPassword')}
						</a>
					</div>
				</Card.Content>
				<Card.Footer>
					<Button class="w-full" disabled={!$emailValid || !$passwordValid} onclick={submit}
						>{$t('login.title')}</Button
					>
				</Card.Footer>
			</Card.Root>
		</div>
		<Footer />
	</div>
	<div class="hidden h-full w-full bg-login-banner bg-cover bg-no-repeat xl:block">
		<div
			class="to-black-80 flex h-full w-full flex-col justify-end bg-gradient-to-b from-transparent to-black/80 p-24"
		>
			<div class="text-4xl font-semibold text-white">
				{$t('login.slug')}
			</div>
		</div>
	</div>
</div>
