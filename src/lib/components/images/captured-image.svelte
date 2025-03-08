<script lang="ts">
	import * as Dialog from '@/components/ui/dialog';
	import { useAuthContext } from '@/context/auth';
	import { useGraphqlContext } from '@/context/graphql';
	import { t } from '@/translations';
	import { Cctv } from 'lucide-svelte';
	import moment from 'moment';

	type Props = {
		id: string;
		cctv: string;
		date: Date;
		class: string;
	};

	let { id, cctv, date, class: vehicleClass }: Props = $props();
	let { access_token } = useAuthContext();
	const { apiUrl } = useGraphqlContext();
	let imageUrl = $derived(`${apiUrl}/files/detections/${$access_token}/${id}`);
</script>

<Dialog.Root>
	<Dialog.Trigger>
		{#snippet child({ props })}
			<button {...props}>
				<img src={imageUrl} alt={id} class="h-[50px]" />
			</button>
		{/snippet}
	</Dialog.Trigger>
	<Dialog.Content>
		<Dialog.Header>
			<Dialog.Title>{$t(`common.${vehicleClass}`)}</Dialog.Title>
			<Dialog.Description>{moment(date).format('YYYY-MM-DD HH:mm:ss')}</Dialog.Description>
		</Dialog.Header>
		<img src={imageUrl} alt={id} class="aspect-video" />
		<div class="flex items-center justify-center gap-2">
			<Cctv class="size-4" />
			<span>{cctv}</span>
		</div>
	</Dialog.Content>
</Dialog.Root>
