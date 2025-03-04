<script lang="ts">
	import * as InputOtp from '@/components/ui/input-otp';
	import CardLayout from './card-layout.svelte';
	import { t } from '@/translations';
	import Button from '@/components/ui/button/button.svelte';
	import { REGEXP_ONLY_DIGITS } from 'bits-ui';

	type Props = {
		step: number;
	};

	let { step = $bindable(1) }: Props = $props();
	let otp = $state('');

	function onclick() {
		step += 1;
	}
</script>

<CardLayout
	title={$t('forgot-password.step.otp.title')}
	description={$t('forgot-password.step.otp.description', { email: 'example@example.com' })}
>
	<div class="flex justify-center">
		<InputOtp.Root maxlength={6} bind:value={otp} pattern={REGEXP_ONLY_DIGITS}>
			{#snippet children({ cells })}
				<InputOtp.Group>
					{#each cells as cell}
						<InputOtp.Slot {cell} />
					{/each}
				</InputOtp.Group>
			{/snippet}
		</InputOtp.Root>
	</div>
	{#snippet footer()}
		<Button class="w-full" disabled={otp.length < 6} {onclick}>
			{$t('common.submit')}
		</Button>
	{/snippet}
</CardLayout>
