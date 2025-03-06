<script lang="ts">
	import type { Snippet } from 'svelte';
	import ScrollArea from '../ui/scroll-area/scroll-area.svelte';
	import type { Permission } from '@/services/graphql/__generated__/graphql';
	import { useAuthContext } from '@/context/auth';
	import { t } from '@/translations';

	type Props = {
		children: Snippet<[]>;
		title?: string;
		scrollable?: boolean;
		permissions?: Permission[];
	};

	let { children, title, scrollable = false, permissions = [] }: Props = $props();

	const { me } = useAuthContext();
	const user = me();
	const hasPermission = permissions.every((permission) =>
		user.data.role.permissions.includes(permission)
	);
</script>

<svelte:head>
	<title>VISWORK - {title}</title>
</svelte:head>

{#if hasPermission}
	<div class="flex h-full w-full flex-1 flex-col overflow-hidden">
		<div class="pt-4">
			<h1 class="text-2xl font-semibold">{title}</h1>
		</div>
		{#if scrollable}
			<ScrollArea class="h-full w-full flex-1" orientation="vertical">
				{@render children?.()}
			</ScrollArea>
		{:else}
			{@render children?.()}
		{/if}
	</div>
{:else}
	<div class="flex h-full w-full flex-1 items-center justify-center">
		<h1 class="text-2xl font-semibold text-muted-foreground">
			{$t('error.not-allowed')}
		</h1>
	</div>
{/if}
