<script lang="ts">
	import * as Layout from '@/components/layout';
	import { renderComponent } from '@/components/ui/data-table';
	import { useGraphqlContext } from '@/context/graphql';
	import {
		type AllRolesQuery,
		Permission,
		type Role
	} from '@/services/graphql/__generated__/graphql';
	import { ALL_ROLES } from '@/services/graphql/schema/roles';
	import { t } from '@/translations';
	import type { ColumnDef } from '@tanstack/table-core';
	import { onMount } from 'svelte';
	import { toast } from 'svelte-sonner';
	import RolePermissions from './role-permissions.svelte';
	import RoleActions from './role-actions.svelte';
	import RoleAdd from './role-add.svelte';
	import * as Table from '@/components/custom/table';

	const { client } = useGraphqlContext();
	let data = $state<Role[]>([]);

	const load = async () => {
		const { data: res, error } = await client.query<AllRolesQuery>(ALL_ROLES, {});
		if (error) {
			toast.error(error.message);
			return;
		}

		if (!res) {
			toast.error('Failed to get roles');
			return;
		}

		data = res.roles;
	};

	onMount(load);

	const columns: ColumnDef<Role>[] = [
		{
			accessorKey: 'name',
			header: $t('role.name'),
			cell: ({ row }) => row.original.name
		},
		{
			accessorKey: 'description',
			header: $t('role.description'),
			cell: ({ row }) => row.original.description
		},
		{
			accessorKey: 'permissions',
			header: $t('role.permissions'),
			cell: ({ row }) => renderComponent(RolePermissions, { permissions: row.original.permissions })
		},
		{
			id: 'actions',
			cell: ({ row }) => renderComponent(RoleActions, { role: row.original, remove: removeRole })
		}
	];

	const addRole = (role: Role) => {
		data = [...data, role];
	};

	const removeRole = (role: Role) => {
		data = data.filter((r) => r.id !== role.id);
	};
</script>

<Layout.Content title={$t('common.role')} permissions={[Permission.RoleRead]} scrollable>
	<Table.Root {columns} {data} writePermission={[Permission.RoleWrite]}>
		{#snippet add()}
			{$t('role.add.title')}
		{/snippet}
		{#snippet addForm(Submit)}
			<RoleAdd addButton={Submit} finish={addRole} />
		{/snippet}
	</Table.Root>
</Layout.Content>
