<script lang="ts">
	import * as Table from '@/components/custom/table';
	import { useGraphqlContext } from '@/context/graphql';
	import {
		type DeleteCctvMutation,
		Permission,
		type AllCctvsQuery,
		type DeleteCctvMutationVariables
	} from '@/services/graphql/__generated__/graphql';
	import { DELETE_CCTV } from '@/services/graphql/schema/cctv';
	import { toast } from 'svelte-sonner';
	import { t } from '@/translations';
	import type { Snippet } from 'svelte';
	import CctvEdit from './cctv-edit.svelte';

	type Props = {
		cctv: AllCctvsQuery['cctvs'][number];
		remove: (cctv: AllCctvsQuery['cctvs'][number]) => void;
	};

	let { cctv, remove }: Props = $props();

	const { client } = useGraphqlContext();
	const deleteCctv = async () => {
		const { error } = await client.mutation<DeleteCctvMutation, DeleteCctvMutationVariables>(
			DELETE_CCTV,
			{ id: cctv.id }
		);
		if (error) {
			toast.error(error.message);
			return;
		}
		remove(cctv);
		toast.success($t('cctv.deleted'));
	};
</script>

{#snippet editForm(submit: Snippet<[Table.EditSubmitButtonProps]>)}
	<CctvEdit {cctv} {submit} />
{/snippet}

<Table.Actions permissions={[Permission.CctvWrite]} edit delete>
	{#snippet deleteDialog(dialog)}
		{@render dialog({
			title: $t('cctv.delete.title'),
			description: $t('cctv.delete.description', { name: cctv.name }),
			confirm: deleteCctv
		})}
	{/snippet}
	{#snippet editDialog(dialog)}
		{@render dialog({
			title: $t('cctv.edit.title'),
			children: editForm
		})}
	{/snippet}
</Table.Actions>
