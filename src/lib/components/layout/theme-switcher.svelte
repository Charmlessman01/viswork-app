<script lang="ts">
	import * as Tabs from '@/components/ui/tabs';
	import { Moon, Sun } from 'lucide-svelte';
	import { t } from '@/translations';
	import { mode, setMode, toggleMode } from 'mode-watcher';
	import { useSidebar } from '../ui/sidebar';
	import Button from '../ui/button/button.svelte';

	const sidebar = useSidebar();
</script>

{#if sidebar.open}
	<Tabs.Root value={$mode} onValueChange={(value) => setMode(value as 'light' | 'dark')}>
		<Tabs.List class="grid grid-cols-2">
			<Tabs.Trigger value="light" class="flex items-center gap-2 text-xs">
				<Sun class="size-4" />
				<span>{$t('common.light')}</span>
			</Tabs.Trigger>
			<Tabs.Trigger value="dark" class="flex items-center gap-2 text-xs">
				<Moon class="size-4" />
				<span>{$t('common.dark')}</span>
			</Tabs.Trigger>
		</Tabs.List>
	</Tabs.Root>
{:else}
	<Button variant="outline" size="icon" onclick={toggleMode}>
		{#if $mode === 'light'}
			<Sun class="size-4" />
		{:else}
			<Moon class="size-4" />
		{/if}
	</Button>
{/if}
