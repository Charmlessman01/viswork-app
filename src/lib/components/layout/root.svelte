<script lang="ts">
	import * as Sidebar from '@/components/ui/sidebar';
	import AppSidebar from './app-sidebar.svelte';
	import Navbar from './navbar.svelte';

	let { children } = $props();
</script>

<Sidebar.Provider class="h-svh">
	<AppSidebar />
	<Sidebar.Inset class="flex h-full w-full flex-col overflow-hidden p-4">
		<Navbar />
		{@render children?.()}
	</Sidebar.Inset>
</Sidebar.Provider>
