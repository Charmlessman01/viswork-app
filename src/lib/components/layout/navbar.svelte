<script lang="ts">
	import * as Sidebar from '@/components/ui/sidebar';
	import Button from '@/components/ui/button/button.svelte';
	import { useAuthContext } from '@/context/auth';
	import * as Avatar from '@/components/ui/avatar';
	import { useGraphqlContext } from '@/context/graphql';
	import Logo from '../images/logo.svelte';
	import { IsMobile } from '@/hooks/is-mobile.svelte';
	import { Menu } from 'lucide-svelte';
	import { IsTablet } from '@/hooks/is-tablet.svelte';

	const sidebar = Sidebar.useSidebar();
	const { me } = useAuthContext();
	const { apiUrl } = useGraphqlContext();
	const isMobile = new IsMobile();
	const isTablet = new IsTablet();
	const user = me();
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
	<Button variant="outline" class="hidden md:flex">
		<Avatar.Root class="size-6">
			<Avatar.Image src="{apiUrl}/files/avatar/{user.data.avatarId}" alt="avatar" />
			<Avatar.Fallback class="text-xs">
				{user.data.name?.slice(0, 2).toUpperCase()}
			</Avatar.Fallback>
		</Avatar.Root>
		<span>{user.data.name}</span>
	</Button>
	<div class="md:hidden">
		<Logo placement="navbar" />
	</div>
	<a href="/profile" class="md:hidden">
		<Avatar.Root class="size-8">
			<Avatar.Image src="{apiUrl}/files/avatar/{user.data.avatarId}" alt="avatar" />
			<Avatar.Fallback class="text-xs">
				{user.data.name?.slice(0, 2).toUpperCase()}
			</Avatar.Fallback>
		</Avatar.Root>
	</a>
</nav>
