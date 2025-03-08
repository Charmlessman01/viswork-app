<script lang="ts">
	import * as AlertDialog from '@/components/ui/alert-dialog';
	import AvatarImage from '@/components/custom/others/avatar-image.svelte';
	import Button from '@/components/ui/button/button.svelte';
	import { t } from '@/translations';
	import { toast } from 'svelte-sonner';
	import { useGraphqlContext } from '@/context/graphql';
	import type {
		ChangeUserAvatarMutation,
		ChangeUserAvatarMutationVariables
	} from '@/services/graphql/__generated__/graphql';
	import { CHANGE_USER_AVATAR } from '@/services/graphql/schema/users';

	let avatarInput: HTMLInputElement | null = $state(null);
	let file: File | null = $state(null);
	let fileSrc = $derived(file ? URL.createObjectURL(file) : '');
	let open = $state(false);
	const { client } = useGraphqlContext();

	const handleFileChange = (event: Event) => {
		// check if it is an png/jpg image
		const target = event.target as HTMLInputElement;
		const files = target.files;
		const selected = files?.[0];
		if (selected && (selected.type === 'image/png' || selected.type === 'image/jpeg')) {
			//    check if file size is less than 200kb
			if (selected.size > 2000 * 1024) {
				toast.error($t('error.invalid_file', { expected: '<2mb' }));
			} else {
				file = selected;
				open = true;
			}
		} else {
			toast.error($t('error.invalid_file', { expected: 'png/jpg' }));
		}
	};

	const save = async () => {
		if (!file) {
			return;
		}

		const { error } = await client.mutation<
			ChangeUserAvatarMutation,
			ChangeUserAvatarMutationVariables
		>(CHANGE_USER_AVATAR, { file });

		if (error) {
			toast.error(error.message);
			return;
		}
		window.location.reload();
	};
</script>

<AlertDialog.Root
	bind:open
	onOpenChange={(state) => {
		if (!state) {
			file = null;
			if (avatarInput) {
				avatarInput.files = null;
				avatarInput.value = '';
			}
		}
	}}
>
	<AlertDialog.Content>
		<AlertDialog.Header>
			<AlertDialog.Title>{$t('profile.avatar.title')}</AlertDialog.Title>
		</AlertDialog.Header>
		<img src={fileSrc} alt="avatar" class="h-[300px] w-full object-cover" />
		<AlertDialog.Footer>
			<AlertDialog.Action onclick={save}>{$t('common.save')}</AlertDialog.Action>
			<AlertDialog.Cancel>{$t('common.cancel')}</AlertDialog.Cancel>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>

<input
	type="file"
	accept="image/png, image/jpeg"
	class="hidden"
	bind:this={avatarInput}
	onchange={handleFileChange}
/>
<div class="flex items-center gap-12">
	<AvatarImage class="size-20" />
	<Button variant="outline" onclick={() => avatarInput?.click()}>{$t('profile.change')}</Button>
</div>
