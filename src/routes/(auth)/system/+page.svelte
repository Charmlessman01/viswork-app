<script lang="ts">
	import * as Layout from '@/components/layout';
	import * as Card from '@/components/ui/card';
	import { useGraphqlContext } from '@/context/graphql';
	import {
		Permission,
		type System,
		type SystemQuery
	} from '@/services/graphql/__generated__/graphql';
	import { SYSTEM } from '@/services/graphql/schema/system';
	import { t } from '@/translations';
	import { onMount } from 'svelte';
	import { toast } from 'svelte-sonner';
	import { formatBytes } from '@/utils';
	import Memory from './memory.svelte';
	import Storage from './storage.svelte';

	let system = $state<System | null>(null);
	const { client } = useGraphqlContext();

	const load = async () => {
		const { data, error } = await client.query<SystemQuery>(SYSTEM, {});
		if (error) {
			toast.error(error.message);
			return;
		}

		if (!data) {
			toast.error('Failed to get system');
			return;
		}

		system = data.system;
	};

	onMount(load);
</script>

{#snippet info(label: string, value: string)}
	<div class="flex flex-col gap-1">
		<p class="font-medium">{label}</p>
		<div class="rounded-md border bg-muted p-2 text-muted-foreground">{value}</div>
	</div>
{/snippet}

<Layout.Content title={$t('common.system')} permissions={[Permission.System]} scrollable>
	{#if system}
		<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
			<Card.Root class="md:col-span-2">
				<Card.Header>
					<Card.Title>
						{$t('system.serverInfo')}
					</Card.Title>
				</Card.Header>
				<Card.Content>
					<div class="grid gap-4 md:grid-cols-2">
						{@render info($t('system.appVersion'), system.version)}
						{@render info($t('system.os'), system.os)}
						{@render info($t('system.cpu'), system.cpu)}
						{@render info($t('system.storage'), formatBytes(system.diskTotal))}
						{@render info($t('system.memory'), formatBytes(system.memoryTotal))}
						{#each system.gpus as gpu, index (index)}
							{@render info(`GPU ${index + 1}`, gpu)}
						{/each}
					</div>
				</Card.Content>
			</Card.Root>
			<Memory used={system.memoryUsed} total={system.memoryTotal} />
			<Storage used={system.diskUsed} total={system.diskTotal} />
		</div>
	{/if}
</Layout.Content>
