<script lang="ts">
	import * as AlertDialog from '@/components/ui/alert-dialog';
	import { useAuthContext } from '@/context/auth';
	import PublicApi from '@/services/api/public-api';
	import { toast } from 'svelte-sonner';
	import { t } from '@/translations';
	import { LogOutIcon } from 'lucide-svelte';
	import { buttonVariants } from '../ui/button';
	import { useSidebar } from '../ui/sidebar';

	const { accessToken } = useAuthContext();
	const client = new PublicApi();
	const sidebar = useSidebar();

	const logout = async () => {
		const res = await client.logout(accessToken());
		if ('error' in res) {
			toast.error(res.error);
		} else {
			window.location.reload();
		}
	};
</script>

<div class="border-t py-2">
	<AlertDialog.Root>
		<AlertDialog.Trigger
			class={buttonVariants({
				variant: 'ghost',
				size: sidebar.open ? 'default' : 'icon',
				class: sidebar.open ? 'w-full justify-start' : ''
			})}
		>
			<LogOutIcon class="text-destructive" />
			{#if sidebar.open}
				<span>{$t('common.logout.title')}</span>
			{/if}
		</AlertDialog.Trigger>
		<AlertDialog.Content>
			<AlertDialog.Header>
				<AlertDialog.Title>{$t('common.logout.title')}</AlertDialog.Title>
			</AlertDialog.Header>
			<AlertDialog.Description>
				{$t('common.logout.description')}
			</AlertDialog.Description>
			<AlertDialog.Footer>
				<AlertDialog.Cancel>{$t('common.cancel')}</AlertDialog.Cancel>
				<AlertDialog.Action class="bg-destructive text-white" onclick={logout}
					>{$t('common.logout.title')}</AlertDialog.Action
				>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Root>
</div>
