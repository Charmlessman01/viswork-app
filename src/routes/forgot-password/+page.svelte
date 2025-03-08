<script lang="ts">
	import type { PageProps } from './$types';
	import Email from './email.svelte';
	import Finish from './finish.svelte';
	import Otp from './otp.svelte';
	import Password from './password.svelte';
	import Sidebar from './sidebar.svelte';

	let { data }: PageProps = $props();
	const csrf = data.csrf;
	let email = $state('');
	let token = $state('');

	let step = $state(1);
</script>

<svelte:head>
	<title>Forgot Password</title>
</svelte:head>

<Sidebar {step}>
	<div class="flex justify-center">
		{#if step === 1}
			<Email bind:step {csrf} bind:email bind:token />
		{:else if step === 2}
			<Otp bind:step {email} {token} />
		{:else if step === 3}
			<Password bind:step {token} />
		{:else if step === 4}
			<Finish />
		{/if}
	</div>
</Sidebar>
