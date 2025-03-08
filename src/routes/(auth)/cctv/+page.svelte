<script lang="ts">
	import * as Layout from '@/components/layout';
	import * as Table from '@/components/custom/table';
	import { useGraphqlContext } from '@/context/graphql';
	import {
		type AllCctvsQuery,
		CctvStatus,
		Permission
	} from '@/services/graphql/__generated__/graphql';
	import { ALL_CCTVS } from '@/services/graphql/schema/cctv';
	import { t } from '@/translations';
	import type { ColumnDef } from '@tanstack/table-core';
	import { createRawSnippet, onMount } from 'svelte';
	import { toast } from 'svelte-sonner';
	import CctvAdd from './cctv-add.svelte';
	import { renderComponent } from '@/components/ui/data-table';
	import Badge from '@/components/ui/badge/badge.svelte';
	import CctvActions from './cctv-actions.svelte';

	const { client } = useGraphqlContext();
	let data = $state<AllCctvsQuery['cctvs']>([]);

	onMount(async () => {
		const { data: res, error } = await client.query<AllCctvsQuery>(ALL_CCTVS, {});
		if (error) {
			toast.error(error.message);
			return;
		}

		if (!res) {
			toast.error('Failed to get cctvs');
			return;
		}

		data = res.cctvs;
	});

	const columns: ColumnDef<AllCctvsQuery['cctvs'][number]>[] = [
		{
			accessorKey: 'name',
			header: $t('cctv.name'),
			cell: ({ row }) => row.original.name
		},
		{
			accessorKey: 'description',
			header: $t('cctv.description'),
			cell: ({ row }) => row.original.description
		},
		{
			accessorKey: 'status',
			header: $t('cctv.status'),
			cell: ({ row }) =>
				renderComponent(Badge, {
					variant: row.original.status === CctvStatus.Offline ? 'destructive' : 'outline',
					children: createRawSnippet<[]>(() => ({ render: () => row.original.status }))
				})
		},
		{
			id: 'actions',
			cell: ({ row }) => renderComponent(CctvActions, { cctv: row.original, remove: removeCctv })
		}
	];

	const removeCctv = (cctv: AllCctvsQuery['cctvs'][number]) => {
		data = data.filter((c) => c.id !== cctv.id);
	};

	const addCctv = (cctv: AllCctvsQuery['cctvs'][number]) => {
		data = [...data, cctv];
	};
</script>

<Layout.Content title={$t('common.cctv')} permissions={[Permission.CctvRead]} scrollable>
	<Table.Root {columns} {data} writePermission={[Permission.CctvWrite]}>
		{#snippet add()}
			{$t('cctv.add.title')}
		{/snippet}
		{#snippet addForm(Submit)}
			<CctvAdd addButton={Submit} finish={addCctv} />
		{/snippet}
	</Table.Root>
</Layout.Content>
