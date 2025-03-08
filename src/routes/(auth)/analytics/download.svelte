<script lang="ts">
	import * as Dialog from '@/components/ui/dialog';
	import { Button } from '@/components/ui/button';
	import { FileDown } from 'lucide-svelte';
	import { t } from '@/translations';
	import DatePicker from '@/components/custom/others/date-picker.svelte';
	import type { DateValue } from '@internationalized/date';
	import { useGraphqlContext } from '@/context/graphql';
	import { useAuthContext } from '@/context/auth';

	let open = $state(false);
	let value: DateValue | undefined = $state(undefined);
	const { access_token } = useAuthContext();
	const { apiUrl } = useGraphqlContext();

	const download = () => {
		if (!value) return;
		let day = value.day;
		let month = value.month;
		let year = value.year;
		const url = `${apiUrl}/files/analytics?token=${$access_token}&day=${day}&month=${month}&year=${year}`;
		window.open(url, '_blank');
	};
</script>

<Dialog.Root
	bind:open
	onOpenChange={(state) => {
		if (!state) value = undefined;
	}}
>
	<Dialog.Content>
		<Dialog.Header>
			<Dialog.Title>{$t('common.download')}</Dialog.Title>
		</Dialog.Header>
		<DatePicker bind:value placeholder={$t('common.selectDate')} />
		<Dialog.Footer>
			<Button disabled={!value} onclick={download}>
				{$t('common.download')}
			</Button>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>

<Button variant="outline" onclick={() => (open = true)}>
	<FileDown class="size-4" />
	<span>{$t('common.download')}</span>
</Button>
