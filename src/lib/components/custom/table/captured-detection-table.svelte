<script lang="ts">
	import * as Table from '@/components/ui/table';
	import {
		getCoreRowModel,
		getPaginationRowModel,
		type PaginationState,
		type ColumnDef
	} from '@tanstack/table-core';
	import type { Detection } from '../../../../routes/(auth)/analytics/types';
	import {
		createSvelteTable,
		FlexRender,
		renderComponent,
		renderSnippet
	} from '@/components/ui/data-table';
	import * as Pagination from '@/components/ui/pagination';
	import { ChevronLeft, ChevronRight } from 'lucide-svelte';
	import moment from 'moment';
	import { t } from '@/translations';
	import { createRawSnippet } from 'svelte';
	import CapturedImage from '@/components/images/captured-image.svelte';

	type Props = {
		data: Detection[];
		totalPage: number;
		page: number;
	};

	let { data, totalPage, page = $bindable(1) }: Props = $props();
	let pagination = $state<PaginationState>({ pageIndex: page - 1, pageSize: 10 });

	const columns: ColumnDef<Detection>[] = [
		{
			id: 'image',
			cell: ({ row }) => {
				return renderComponent(CapturedImage, { id: row.original.id });
			}
		},
		{
			accessorKey: 'class',
			header: () => $t('common.class'),
			cell: ({ row }) => {
				const snippet = createRawSnippet<[]>(() => {
					return {
						render: () => `<p>${$t(`common.${row.original.class}`)}</p>`
					};
				});
				return renderSnippet(snippet, []);
			}
		},
		{
			accessorKey: 'timestamp',
			header: () => $t('common.date'),
			cell: ({ row }) => {
				const snippet = createRawSnippet<[]>(() => {
					return {
						render: () => `<p>${moment(row.original.timestamp).format('YYYY-MM-DD HH:mm:ss')}</p>`
					};
				});
				return renderSnippet(snippet, []);
			}
		},
		{
			accessorKey: 'cctv',
			header: () => $t('common.cctv'),
			cell: ({ row }) => {
				const snippet = createRawSnippet<[]>(() => {
					return {
						render: () => `<p>${row.original.cctv}</p>`
					};
				});
				return renderSnippet(snippet, []);
			}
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
{#if totalPage > 1}
	<Pagination.Root count={totalPage} perPage={10} bind:page>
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
{/if}
