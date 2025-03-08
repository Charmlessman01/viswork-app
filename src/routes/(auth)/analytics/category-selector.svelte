<script lang="ts">
	import * as Select from '@/components/ui/select';
	import * as Tabs from '@/components/ui/tabs';
	import { IsMobile } from '@/hooks/is-mobile.svelte';
	import { t } from '@/translations';

	type Props = {
		category: string;
	};

	let { category = $bindable('vehicle') }: Props = $props();
	let isMobile = new IsMobile();
</script>

{#if isMobile.current}
	<Select.Root type="single" bind:value={category}>
		<Select.Trigger class="w-fit">
			{$t(`common.${category}`)}
		</Select.Trigger>
		<Select.Content>
			<Select.Item value="vehicle">{$t('common.vehicle')}</Select.Item>
			<Select.Item value="crowd">{$t('common.crowd')}</Select.Item>
		</Select.Content>
	</Select.Root>
{:else}
	<Tabs.Root bind:value={category}>
		<Tabs.List>
			<Tabs.Trigger value="vehicle">{$t('common.vehicle')}</Tabs.Trigger>
			<Tabs.Trigger value="crowd">{$t('common.crowd')}</Tabs.Trigger>
		</Tabs.List>
	</Tabs.Root>
{/if}
