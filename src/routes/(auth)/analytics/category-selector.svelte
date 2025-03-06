<script lang="ts">
    import * as Tabs from '@/components/ui/tabs';
    import { t } from '@/translations';

    type Props = {
        category: string;
    };

    let { category = $bindable('vehicle') }: Props = $props();
</script>

<Tabs.Root bind:value={category}>
    <Tabs.List>
        <Tabs.Trigger value="vehicle">{$t('common.vehicle')}</Tabs.Trigger>
        <Tabs.Trigger value="crowd">{$t('common.crowd')}</Tabs.Trigger>
    </Tabs.List>
</Tabs.Root>