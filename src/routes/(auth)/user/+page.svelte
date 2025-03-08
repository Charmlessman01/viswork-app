<script lang="ts">
	import * as Layout from '@/components/layout';
	import * as Table from '@/components/custom/table';
	import Badge from '@/components/ui/badge/badge.svelte';
	import { renderComponent } from '@/components/ui/data-table';
	import { useGraphqlContext } from '@/context/graphql';
	import { type AllUsersQuery, Permission } from '@/services/graphql/__generated__/graphql';
	import { ALL_USERS } from '@/services/graphql/schema/users';
	import { t } from '@/translations';
	import type { ColumnDef } from '@tanstack/table-core';
	import { createRawSnippet, onMount } from 'svelte';
	import { toast } from 'svelte-sonner';
	import UserActions from './user-actions.svelte';
	import UserAdd from './user-add.svelte';

	const { client } = useGraphqlContext();
	let data = $state<AllUsersQuery['users']>([]);

	onMount(async () => {
		const { data: res, error } = await client.query<AllUsersQuery>(ALL_USERS, {});
		if (error) {
			toast.error(error.message);
			return;
		}

		if (!res) {
			toast.error('Failed to get users');
			return;
		}

		data = res.users;
	});

	const columns: ColumnDef<AllUsersQuery['users'][number]>[] = [
		{
			accessorKey: 'email',
			header: $t('user.email'),
			cell: ({ row }) => row.original.email
		},
		{
			id: 'name',
			header: $t('user.name'),
			cell: ({ row }) => row.original.data.name
		},
		{
			id: 'role',
			header: $t('user.role'),
			cell: ({ row }) =>
				renderComponent(Badge, {
					variant: 'outline',
					children: createRawSnippet<[]>(() => {
						return {
							render: () => row.original.data.role.name
						};
					})
				})
		},
		{
			accessorKey: 'hidden',
			header: '',
			cell: ({ row }) => {
				if (row.original.hidden) {
					return renderComponent(Badge, {
						children: createRawSnippet<[]>(() => ({ render: () => $t('common.hidden') }))
					});
				}
			}
		},
		{
			id: 'actions',
			cell: ({ row }) => renderComponent(UserActions, { user: row.original, remove: removeUser })
		}
	];

	const removeUser = (user: AllUsersQuery['users'][number]) => {
		data = data.filter((u) => u.id !== user.id);
	};

	const addUser = (user: AllUsersQuery['users'][number]) => {
		data = [...data, user];
	};
</script>

<Layout.Content title={$t('common.user')} permissions={[Permission.UserRead]} scrollable>
	<Table.Root {columns} {data} writePermission={[Permission.UserWrite]}>
		{#snippet add()}
			{$t('user.add.title')}
		{/snippet}
		{#snippet addForm(Submit)}
			<UserAdd addButton={Submit} finish={addUser} />
		{/snippet}
	</Table.Root>
</Layout.Content>
