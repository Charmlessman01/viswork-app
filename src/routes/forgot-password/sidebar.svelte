<script lang="ts">
	import * as Sidebar from '@/components/ui/sidebar';
	import { t } from '@/translations';
	import { Check } from 'lucide-svelte';
	import type { Snippet } from 'svelte';
	import Stepper from './stepper.svelte';

	type Props = {
		step: number;
		children: Snippet<[]>;
	};

	let { step, children }: Props = $props();
</script>

{#snippet menu(index: number, name: string)}
	<Sidebar.Menu>
		<Sidebar.MenuItem>
			<div class="flex items-center gap-2 {step === index ? 'font-medium text-primary' : ''}">
				<div class="flex h-6 w-6 items-center justify-center rounded-full border p-1">
					{#if step > index}
						<div class="rounded-full bg-green-500 p-1 text-white">
							<Check class="size-2" />
						</div>
					{:else}
						{index}
					{/if}
				</div>
				<span>{name}</span>
			</div>
		</Sidebar.MenuItem>
	</Sidebar.Menu>
{/snippet}

<Sidebar.Provider>
	<Sidebar.Root variant="inset">
		<Sidebar.Header>
			<h1>{$t('forgot-password.title')}</h1>
		</Sidebar.Header>
		<Sidebar.Content>
			{@render menu(1, $t('forgot-password.step.email.title'))}
			{@render menu(2, $t('forgot-password.step.otp.title'))}
			{@render menu(3, $t('forgot-password.step.password.title'))}
			{@render menu(4, $t('forgot-password.step.finish.title'))}
		</Sidebar.Content>
	</Sidebar.Root>
	<Sidebar.Inset>
		<main class="grid gap-2 p-2">
			<Stepper {step} />
			{@render children()}
		</main>
	</Sidebar.Inset>
</Sidebar.Provider>
