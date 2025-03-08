<script lang="ts">
	import * as Dialog from '@/components/ui/dialog';
	import * as Layout from '@/components/layout';
	import { useGraphqlContext } from '@/context/graphql';
	import { Permission, type AllCctvsQuery } from '@/services/graphql/__generated__/graphql';
	import { ALL_CCTVS } from '@/services/graphql/schema/cctv';
	import { t } from '@/translations';
	import { onMount } from 'svelte';
	import { toast } from 'svelte-sonner';
	import Button from '@/components/ui/button/button.svelte';
	import { Play, Plus } from 'lucide-svelte';
	import Stream from './stream.svelte';

	let cctvs: AllCctvsQuery['cctvs'] = $state([]);
	let selected: AllCctvsQuery['cctvs'] = $state([]);
	const { client } = useGraphqlContext();

	const load = async () => {
		const { data, error } = await client.query<AllCctvsQuery>(ALL_CCTVS, {});
		if (error) {
			toast.error(error.message);
			return;
		}

		if (!data) {
			toast.error('Failed to get cctvs');
			return;
		}

		cctvs = data.cctvs;
	};

	const remove = (cctv: AllCctvsQuery['cctvs'][number]) => {
		selected = selected.filter((c) => c.id !== cctv.id);
	};

	onMount(load);
</script>

<Layout.Content title={$t('common.streaming')} permissions={[Permission.CctvRead]} scrollable>
	<div class="flex items-center justify-between">
		<h3>{$t('streaming.list')}</h3>
		<Dialog.Root>
			<Dialog.Trigger>
				{#snippet child({ props })}
					<Button variant="outline" {...props}>
						<Plus class="size-4" />
						<span>{$t('streaming.add')}</span>
					</Button>
				{/snippet}
			</Dialog.Trigger>
			<Dialog.Content>
				<Dialog.Header>
					<Dialog.Title>{$t('streaming.add')}</Dialog.Title>
				</Dialog.Header>
				<div class="flex flex-col gap-2">
					{#each cctvs.filter((c) => !selected.includes(c)) as cctv (cctv.id)}
						<div class="flex w-full items-center justify-between rounded-md border p-2">
							<span>{cctv.name}</span>
							<Button
								variant="outline"
								size="icon"
								onclick={() => (selected = [...selected, cctv])}
							>
								<Play class="size-4" />
							</Button>
						</div>
					{/each}
				</div>
			</Dialog.Content>
		</Dialog.Root>
	</div>
	<br />
	{#if selected.length > 0}
		<Stream cctvs={selected} {remove} />
	{/if}
</Layout.Content>
