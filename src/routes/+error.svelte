<script lang="ts">
	import * as Card from '@/components/ui/card';
	import { page } from '$app/state';
	import Logo from '@/components/images/logo.svelte';
	import { t } from '@/translations';
	import Button from '@/components/ui/button/button.svelte';
</script>

<div class="flex h-full w-full flex-1 items-center justify-center p-4">
	<Card.Root class="md:w-1/3">
		<Card.Header>
			<Card.Title class="flex items-center justify-center">
				<Logo placement="login" />
			</Card.Title>
		</Card.Header>
		<Card.Content>
			<p class="text-center">
				{#if page.status === 404}
					{$t('error.notFound')}
				{:else}
					{$t('error.internal')}
				{/if}
			</p>
			<div class="flex justify-center pt-8">
				<Button href="/">
					{$t('common.back')}
				</Button>
			</div>
		</Card.Content>
	</Card.Root>
</div>
