<script lang="ts">
	import { Check } from 'lucide-svelte';
	import { t } from '@/translations';

	type Props = {
		step: number;
	};

	let { step }: Props = $props();
</script>

{#snippet menu(index: number, name: string)}
	<div class="flex items-center gap-1">
		<div
			class="flex h-6 w-6 items-center justify-center rounded-full border {step === index ||
			step > index
				? 'bg-primary text-white'
				: ''}"
		>
			{#if step > index}
				<Check class="size-2" />
			{:else}
				{index}
			{/if}
		</div>
		<div class:hidden={step !== index} class="font-medium text-primary">{name}</div>
	</div>
{/snippet}

{#snippet connector(index: number)}
	<div class="h-0.5 flex-1 {step >= index ? 'bg-primary' : 'bg-gray-200'} mx-1"></div>
{/snippet}

<div class="flex w-full items-center md:hidden">
	{@render menu(1, $t('forgot-password.step.email.title'))}
	{@render connector(2)}
	{@render menu(2, $t('forgot-password.step.otp.title'))}
	{@render connector(3)}
	{@render menu(3, $t('forgot-password.step.password.title'))}
	{@render connector(4)}
	{@render menu(4, $t('forgot-password.step.finish.title'))}
</div>
