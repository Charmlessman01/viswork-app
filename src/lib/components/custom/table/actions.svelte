<script lang="ts">
	import * as Dialog from '@/components/ui/dialog';
	import * as AlertDialog from '@/components/ui/alert-dialog';
	import { useAuthContext } from '@/context/auth';
	import type { Permission } from '@/services/graphql/__generated__/graphql';
	import { Pencil, Trash2 } from 'lucide-svelte';
	import { buttonVariants } from '../../ui/button';
	import type { EditDialogProps, DeleteDialogProps, EditSubmitButtonProps } from '.';
	import { t } from '@/translations';
	import type { Snippet } from 'svelte';
	import Button from '@/components/ui/button/button.svelte';

	type Props = {
		permissions: Permission[];
		edit?: boolean;
		delete?: boolean;
		editDialog?: Snippet<[Snippet<[EditDialogProps]>]>;
		deleteDialog?: Snippet<[Snippet<[DeleteDialogProps]>]>;
	};

	const {
		permissions,
		edit = true,
		delete: canDelete = true,
		editDialog,
		deleteDialog
	}: Props = $props();
	const { me } = useAuthContext();
	const hasPermission = permissions.every((permission) =>
		me.data.role.permissions.includes(permission)
	);

	let openEdit = $state(false);
	let openDelete = $state(false);
</script>

{#snippet editDialogSaveSnippet({ text, onclick, disabled = false }: EditSubmitButtonProps)}
	<Dialog.Footer>
		<Button
			onclick={() => {
				onclick();
				openEdit = false;
			}}
			class="bg-primary"
			{disabled}>{text}</Button
		>
	</Dialog.Footer>
{/snippet}

{#snippet editDialogSnippet({ title, children }: EditDialogProps)}
	<Dialog.Content>
		<Dialog.Header>
			<Dialog.Title>{title}</Dialog.Title>
		</Dialog.Header>
		{#if children}
			{@render children(editDialogSaveSnippet)}
		{/if}
	</Dialog.Content>
{/snippet}

{#snippet deleteDialogSnippet({ title, description, confirm }: DeleteDialogProps)}
	<AlertDialog.Content>
		<AlertDialog.Header>
			<AlertDialog.Title>{title}</AlertDialog.Title>
			<AlertDialog.Description>{description}</AlertDialog.Description>
		</AlertDialog.Header>
		<AlertDialog.Footer>
			<AlertDialog.Cancel>{$t('common.cancel')}</AlertDialog.Cancel>
			<AlertDialog.Action
				onclick={() => {
					confirm();
					openDelete = false;
				}}
				class="bg-destructive">{$t('common.delete_confirm')}</AlertDialog.Action
			>
		</AlertDialog.Footer>
	</AlertDialog.Content>
{/snippet}

{#if hasPermission}
	<div class="flex items-center gap-2">
		{#if edit}
			<Dialog.Root>
				<Dialog.Trigger class={buttonVariants({ variant: 'outline', size: 'icon' })}>
					<Pencil class="size-4" />
				</Dialog.Trigger>
				{@render editDialog?.(editDialogSnippet)}
			</Dialog.Root>
		{/if}
		{#if canDelete}
			<AlertDialog.Root bind:open={openDelete}>
				<AlertDialog.Trigger class={buttonVariants({ variant: 'outline', size: 'icon' })}>
					<Trash2 class="size-4 text-destructive" />
				</AlertDialog.Trigger>
				{@render deleteDialog?.(deleteDialogSnippet)}
			</AlertDialog.Root>
		{/if}
	</div>
{/if}
