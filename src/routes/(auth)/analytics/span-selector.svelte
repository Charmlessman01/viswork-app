<script lang="ts">
	import * as Select from '@/components/ui/select';
	import { t } from '@/translations';

	type Props = {
		span: string;
	};

	let { span = $bindable('daily') }: Props = $props();
</script>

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
