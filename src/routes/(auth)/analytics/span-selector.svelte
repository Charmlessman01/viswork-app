<script lang="ts">
	import * as DropdownMenu from '@/components/ui/dropdown-menu';
	import * as Select from '@/components/ui/select';
	import { t } from '@/translations';
	import { Check } from 'lucide-svelte';

	type Props = {
		span: string;
		isMobile: boolean;
	};

	let { span = $bindable('daily'), isMobile }: Props = $props();
</script>

{#if isMobile}
	<DropdownMenu.Sub>
		<DropdownMenu.SubTrigger>
			{$t(`analytics.span.${span}`)}
		</DropdownMenu.SubTrigger>
		<DropdownMenu.SubContent>
			{#each ['daily', 'weekly', 'monthly', 'yearly'] as s}
				<DropdownMenu.Item onclick={() => (span = s)}>
					{$t(`analytics.span.${s}`)}
					{#if span === s}
						<Check class="mr-2 size-4" />
					{/if}
				</DropdownMenu.Item>
			{/each}
		</DropdownMenu.SubContent>
	</DropdownMenu.Sub>
{:else}
	<Select.Root type="single" bind:value={span}>
		<Select.Trigger>
			{$t(`analytics.span.${span}`)}
		</Select.Trigger>
		<Select.Content>
			<Select.Item value="daily">{$t('analytics.span.daily')}</Select.Item>
			<Select.Item value="weekly">{$t('analytics.span.weekly')}</Select.Item>
			<Select.Item value="monthly">{$t('analytics.span.monthly')}</Select.Item>
			<Select.Item value="yearly">{$t('analytics.span.yearly')}</Select.Item>
		</Select.Content>
	</Select.Root>
{/if}
