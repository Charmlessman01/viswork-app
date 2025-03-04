<script lang="ts">
	import Email from './email.svelte';
	import Finish from './finish.svelte';
	import Otp from './otp.svelte';
	import Password from './password.svelte';
	import Sidebar from './sidebar.svelte';

	let step = $state(1);
</script>

<svelte:head>
	<title>Forgot Password</title>
</svelte:head>

<Sidebar {step}>
	<div class="flex justify-center">
		{#if step === 1}
			<Email bind:step />
		{:else if step === 2}
			<Otp bind:step />
		{:else if step === 3}
			<Password bind:step />
		{:else if step === 4}
			<Finish />
		{/if}
	</div>
</Sidebar>
