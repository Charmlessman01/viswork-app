<script lang="ts">
	import * as Input from '@/components/custom/input';
	import type { AddButtonProps } from '@/components/custom/table';
	import type {
		AddCctvMutation,
		AddCctvMutationVariables,
		AllCctvsQuery
	} from '@/services/graphql/__generated__/graphql';
	import type { Snippet } from 'svelte';
	import { t } from '@/translations';
	import { useGraphqlContext } from '@/context/graphql';
	import { toast } from 'svelte-sonner';
	import { ADD_CCTV } from '@/services/graphql/schema/cctv';
	import { get } from 'svelte/store';

	type Props = {
		addButton: Snippet<[AddButtonProps]>;
		finish: (cctv: AllCctvsQuery['cctvs'][number]) => void;
	};

	let { addButton, finish }: Props = $props();
	const { client } = useGraphqlContext();

	const name = Input.createInput('name', 'name', $t('cctv.placeholder.name'), '');
	let nameValid = name.valid;

	const description = Input.createInput(
		'description',
		'description',
		$t('cctv.placeholder.description'),
		''
	);

	const rtsp = Input.createInput('rtsp', 'rtsp', $t('cctv.placeholder.rtsp'), '');
	let rtspValid = rtsp.valid;

	const nameValidator = (value: string) => {
		if (!value) {
			return [$t('error.name_required')];
		}
		return [];
	};

	const rtspValidator = (value: string) => {
		if (!value) {
			return [$t('error.rtsp_required')];
		}
		return [];
	};

	const submit = async (close: () => void) => {
		const id = toast.loading($t('cctv.adding'));
		const { data, error } = await client.mutation<AddCctvMutation, AddCctvMutationVariables>(
			ADD_CCTV,
			{
				name: get(name.value),
				description: get(description.value),
				rtsp: get(rtsp.value)
			}
		);
		if (error) {
			toast.error(error.message, { id });
			return;
		}
		toast.success($t('cctv.added'), { id });
		close();
		if (data) {
			finish(data.addCctv);
		}
	};
</script>

<Input.Root context={name}>
	<Input.Label>{$t('cctv.name')}</Input.Label>
	<Input.Base validator={{ validate: nameValidator }} />
	<Input.Error />
</Input.Root>
<Input.Root context={description}>
	<Input.Label>{$t('cctv.description')}</Input.Label>
	<Input.Base validator={{ validate: () => [] }} />
	<Input.Error />
</Input.Root>
<Input.Root context={rtsp}>
	<Input.Label>{$t('cctv.rtsp')}</Input.Label>
	<Input.Base validator={{ validate: rtspValidator }} />
	<Input.Error />
</Input.Root>
{@render addButton({
	onclick: submit,
	text: $t('common.save'),
	disabled: !$nameValid || !$rtspValid
})}
