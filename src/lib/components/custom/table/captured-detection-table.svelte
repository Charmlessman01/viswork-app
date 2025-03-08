<script lang="ts">
	import * as Table from '@/components/ui/table';
	import {
		getCoreRowModel,
		getPaginationRowModel,
		type PaginationState,
		type ColumnDef
	} from '@tanstack/table-core';
	import type { Detection } from '.';
	import { createSvelteTable, FlexRender, renderComponent } from '@/components/ui/data-table';
	import * as Pagination from '@/components/ui/pagination';
	import { ChevronLeft, ChevronRight } from 'lucide-svelte';
	import moment from 'moment';
	import { t } from '@/translations';
	import CapturedImage from '@/components/images/captured-image.svelte';

	type Props = {
		data: Detection[];
		page: number;
		count: number;
	};

	let { data, page = $bindable(1), count }: Props = $props();
	let pagination = $state<PaginationState>({ pageIndex: page - 1, pageSize: 10 });

	const columns: ColumnDef<Detection>[] = [
		{
			id: 'image',
			cell: ({ row }) => {
				return renderComponent(CapturedImage, {
					id: row.original.id,
					cctv: row.original.cctv,
					date: row.original.timestamp,
					class: row.original.class
				});
			}
		},
		{
			accessorKey: 'class',
			header: () => $t('common.class'),
			cell: ({ row }) => $t(`common.${row.original.class}`)
		},
		{
			accessorKey: 'timestamp',
			header: () => $t('common.date'),
			cell: ({ row }) => moment(row.original.timestamp).format('YYYY-MM-DD HH:mm:ss')
		},
		{
			accessorKey: 'cctv',
			header: () => $t('common.cctv'),
			cell: ({ row }) => row.original.cctv
		}
	];

	const table = createSvelteTable({
		get data() {
			return data;
		},
		columns,
		getCoreRowModel: getCoreRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		onPaginationChange: (updater) => {
			if (typeof updater === 'function') {
				pagination = updater(pagination);
			} else {
				pagination = updater;
			}
		},
		state: {
			get pagination() {
				return pagination;
			}
		}
	});
</script>

<div class="rounded-md border">
	<Table.Root>
		<Table.Header>
			{#each table.getHeaderGroups() as headerGroup (headerGroup.id)}
				<Table.Row>
					{#each headerGroup.headers as header (header.id)}
						<Table.Head>
							{#if !header.isPlaceholder}
								<FlexRender
									content={header.column.columnDef.header}
									context={header.getContext()}
								/>
							{/if}
						</Table.Head>
					{/each}
				</Table.Row>
			{/each}
		</Table.Header>
		<Table.Body>
			{#each table.getRowModel().rows as row (row.id)}
				<Table.Row>
					{#each row.getVisibleCells() as cell (cell.id)}
						<Table.Cell>
							<FlexRender content={cell.column.columnDef.cell} context={cell.getContext()} />
						</Table.Cell>
					{/each}
				</Table.Row>
			{/each}
		</Table.Body>
	</Table.Root>
</div>
<br />
<Pagination.Root {count} perPage={10} bind:page>
	{#snippet children({ pages, currentPage })}
		<Pagination.Content>
			<Pagination.Item>
				<Pagination.PrevButton onclick={() => table.previousPage()}>
					<ChevronLeft class="size-4" />
				</Pagination.PrevButton>
			</Pagination.Item>
			{#each pages as page (page.key)}
				<Pagination.Item>
					{#if page.type === 'ellipsis'}
						<Pagination.Ellipsis />
					{:else}
						<Pagination.Link
							{page}
							isActive={currentPage === page.value}
							onclick={() => table.setPageIndex(page.value)}>{page.value}</Pagination.Link
						>
					{/if}
				</Pagination.Item>
			{/each}
			<Pagination.Item>
				<Pagination.NextButton onclick={() => table.nextPage()}>
					<ChevronRight class="size-4" />
				</Pagination.NextButton>
			</Pagination.Item>
		</Pagination.Content>
	{/snippet}
</Pagination.Root>
