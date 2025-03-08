<script lang="ts">
	import * as Sidebar from '@/components/ui/sidebar';
	import Button from '@/components/ui/button/button.svelte';
	import { useAuthContext } from '@/context/auth';
	import Logo from '../images/logo.svelte';
	import { IsMobile } from '@/hooks/is-mobile.svelte';
	import { Menu } from 'lucide-svelte';
	import AvatarImage from '../custom/others/avatar-image.svelte';

	const sidebar = Sidebar.useSidebar();
	const { me } = useAuthContext();
	const isMobile = new IsMobile();
</script>

<nav
	class={isMobile.current
		? 'flex items-center justify-between rounded-full border p-2 shadow-md'
		: 'flex items-center justify-between border-b pb-4'}
>
	<div class="hidden md:block">
		<Sidebar.Trigger class="hidden lg:flex" />
	</div>
	{#if isMobile.current}
		<Button variant="ghost" size="icon" onclick={() => sidebar.toggle()}>
			<Menu />
		</Button>
	{/if}
	<Button variant="outline" class="hidden md:flex" href="/profile">
		<AvatarImage />
		<span>{me.data.name}</span>
	</Button>
	<div class="md:hidden">
		<Logo placement="navbar" />
	</div>
	<a href="/profile" class="md:hidden">
		<AvatarImage />
	</a>
</nav>
