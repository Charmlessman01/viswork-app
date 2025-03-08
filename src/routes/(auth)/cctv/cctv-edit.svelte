<script lang="ts">
	import * as Input from '@/components/custom/input';
	import type { EditSubmitButtonProps } from '@/components/custom/table';
	import { useGraphqlContext } from '@/context/graphql';
	import type {
		UpdateCctvMutation,
		AllCctvsQuery,
		UpdateCctvMutationVariables
	} from '@/services/graphql/__generated__/graphql';
	import type { Snippet } from 'svelte';
	import { t } from '@/translations';
	import { get } from 'svelte/store';
	import { UPDATE_CCTV } from '@/services/graphql/schema/cctv';
	import { toast } from 'svelte-sonner';

	type Props = {
		cctv: AllCctvsQuery['cctvs'][number];
		submit: Snippet<[EditSubmitButtonProps]>;
	};

	let { cctv, submit }: Props = $props();
	const { client } = useGraphqlContext();

	const name = Input.createInput('name', 'name', $t('cctv.placeholder.name'), cctv.name);
	let nameValid = name.valid;
	let nameValue = name.value;

	const description = Input.createInput(
		'description',
		'description',
		$t('cctv.placeholder.description'),
		cctv.description
	);
	let descriptionValue = description.value;

	const rtsp = Input.createInput('rtsp', 'rtsp', $t('cctv.placeholder.rtsp'), cctv.rtsp);
	let rtspValid = rtsp.valid;
	let rtspValue = rtsp.value;

	let same = $derived.by(
		() =>
			$nameValue === cctv.name && $rtspValue === cctv.rtsp && $descriptionValue === cctv.description
	);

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

	const save = async () => {
		const nameValue = get(name.value);
		const rtspValue = get(rtsp.value);
		const descriptionValue = get(description.value);

		if (
			nameValue === cctv.name &&
			rtspValue === cctv.rtsp &&
			descriptionValue === cctv.description
		) {
			return;
		}

		const { error } = await client.mutation<UpdateCctvMutation, UpdateCctvMutationVariables>(
			UPDATE_CCTV,
			{
				id: cctv.id,
				name: nameValue,
				rtsp: rtspValue,
				description: descriptionValue
			}
		);

		if (error) {
			toast.error(error.message);
			return;
		}

		toast.success($t('cctv.updated'));
		window.location.reload();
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
{@render submit({
	text: $t('common.save'),
	onclick: save,
	disabled: !$nameValid || !$rtspValid || same
})}
