<script lang="ts">
	import { Check } from 'lucide-svelte';
	import CardLayout from './card-layout.svelte';
	import { t } from '@/translations';
	import Button from '@/components/ui/button/button.svelte';
</script>

<CardLayout
	title={$t('forgot-password.step.finish.title')}
	description={$t('forgot-password.step.finish.description')}
>
	<div class="flex items-center justify-center">
		<div
			class="flex h-20 w-20 items-center justify-center rounded-full border bg-green-500 text-white"
		>
			<Check class="size-10" />
		</div>
	</div>
	{#snippet footer()}
		<Button class="w-full" href="/login">
			{$t('login.title')}
		</Button>
	{/snippet}
</CardLayout>
