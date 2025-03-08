<script lang="ts" generics="T">
	import * as Card from '@/components/ui/card';
	import * as Input from '@/components/custom/input';
	import * as Dialog from '@/components/ui/dialog';
	import type { Snippet } from 'svelte';
	import { t } from '@/translations';
	import { Plus } from 'lucide-svelte';
	import { buttonVariants } from '../../ui/button';
	import type { Permission } from '@/services/graphql/__generated__/graphql';
	import { useAuthContext } from '@/context/auth';
	import { getCoreRowModel, type ColumnDef } from '@tanstack/table-core';
	import { createSvelteTable } from '../../ui/data-table';
	import * as Table from '../../ui/table';
	import FlexRender from '../../ui/data-table/flex-render.svelte';
	import Button from '../../ui/button/button.svelte';
	import type { AddButtonProps } from '.';

	type Props = {
		search?: string;
		add?: Snippet<[]>;
		addForm?: Snippet<[Snippet<[AddButtonProps]>]>;
		writePermission?: Permission[];
		columns: ColumnDef<T>[];
		data: T[];
	};

	let {
		search = $bindable(''),
		add,
		addForm,
		writePermission = [],
		columns,
		data
	}: Props = $props();

	const { me } = useAuthContext();
	const hasPermission = writePermission.every((permission) =>
		me.data.role.permissions.includes(permission)
	);
	let open = $state(false);

	const table = createSvelteTable({
		columns,
		get data() {
			return data;
		},
		getCoreRowModel: getCoreRowModel()
	});
</script>

{#snippet Submit({ onclick, text, disabled = false }: AddButtonProps)}
	<Dialog.Footer>
		<Button
			onclick={() =>
				onclick(() => {
					open = false;
				})}
			{disabled}>{text}</Button
		>
	</Dialog.Footer>
{/snippet}

<Card.Root>
	<Card.Header>
		<div class="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
			<Input.Search bind:value={search} placeholder={$t('common.search')} />
			{#if hasPermission}
				<Dialog.Root bind:open>
					<Dialog.Trigger class={buttonVariants({ variant: 'default' })}>
						<Plus />
						{#if add}
							<span>
								{@render add?.()}
							</span>
						{/if}
					</Dialog.Trigger>
					<Dialog.Content>
						<Dialog.Header>
							<Dialog.Title>{@render add?.()}</Dialog.Title>
						</Dialog.Header>
						{@render addForm?.(Submit)}
					</Dialog.Content>
				</Dialog.Root>
			{/if}
		</div>
	</Card.Header>
	<Card.Content>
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
				{#each table.getCoreRowModel().rows as row (row.id)}
					<Table.Row data-state={row.getIsSelected() && 'selected'}>
						{#each row.getVisibleCells() as cell (cell.id)}
							<Table.Cell>
								<FlexRender content={cell.column.columnDef.cell} context={cell.getContext()} />
							</Table.Cell>
						{/each}
					</Table.Row>
				{/each}
			</Table.Body>
		</Table.Root>
	</Card.Content>
</Card.Root>
