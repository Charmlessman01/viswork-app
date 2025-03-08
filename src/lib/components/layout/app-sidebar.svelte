<script lang="ts">
	import * as Sidebar from '@/components/ui/sidebar';
	import Logo from '@/components/images/logo.svelte';
	import { t } from '@/translations';
	import type { ComponentType } from 'svelte';
	import {
		Cctv,
		ChartBar,
		Computer,
		Home,
		ParkingSquare,
		Shield,
		User,
		Video,
		type Icon
	} from 'lucide-svelte';
	import { page } from '$app/state';
	import { IsTablet } from '@/hooks/is-tablet.svelte';
	import ThemeSwitcher from './theme-switcher.svelte';
	import LanguageSwitcher from './language-switcher.svelte';
	import Logout from './logout.svelte';
	import { IsMobile } from '@/hooks/is-mobile.svelte';
	import { AppVariant, getAppVariant } from '@/const';

	interface SidebarGroups {
		[key: string]: {
			name: string;
			icon: ComponentType<Icon>;
			route: string;
		}[];
	}

	const variant = getAppVariant();

	const groups: SidebarGroups = {
		main: [
			{
				name: $t('common.dashboard'),
				icon: Home,
				route: '/'
			},
			{
				name: $t('common.streaming'),
				icon: Video,
				route: '/streaming'
			},
			{
				name: $t('common.parking'),
				icon: ParkingSquare,
				route: '/parking'
			},
			{
				name: $t('common.analytics'),
				icon: ChartBar,
				route: '/analytics'
			}
		],
		management: [
			{
				name: $t('common.cctv'),
				icon: Cctv,
				route: '/cctv'
			},
			{
				name: $t('common.user'),
				icon: User,
				route: '/user'
			},
			{
				name: $t('common.role'),
				icon: Shield,
				route: '/role'
			}
		],
		other: [
			{
				name: $t('common.system'),
				icon: Computer,
				route: '/system'
			}
		]
	};

	const sidebar = Sidebar.useSidebar();
	const pathname = $derived.by(() => page.url.pathname);
	const isTablet = new IsTablet();
	const isMobile = new IsMobile();

	$effect(() => {
		if (isTablet.current) {
			sidebar.setOpen(false);
		}
	});
</script>

<Sidebar.Root variant={isMobile.current ? 'floating' : 'inset'} collapsible="icon">
	<Sidebar.Header>
		<Logo placement="sidebar" showText={sidebar.open} />
	</Sidebar.Header>
	<Sidebar.Content>
		{#each Object.entries(groups) as [key, group]}
			<Sidebar.Group>
				<Sidebar.GroupLabel>{$t(`common.${key}`)}</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					{#each group as item}
						{@const active = pathname === item.route}
						<Sidebar.MenuButton
							variant={active ? 'outline' : 'default'}
							class={active ? 'border-primary text-primary' : ''}
						>
							{#snippet child({ props })}
								<a href={item.route} {...props}>
									<item.icon />
									<span>{item.name}</span>
								</a>
							{/snippet}
						</Sidebar.MenuButton>
					{/each}
				</Sidebar.GroupContent>
			</Sidebar.Group>
		{/each}
	</Sidebar.Content>
	<Sidebar.Footer>
		<LanguageSwitcher />
		<ThemeSwitcher />
		<Logout />
		{#if sidebar.open && variant !== AppVariant.Sag}
			<div class="rounded-md bg-muted p-2 text-xs">
				Powered by <a href="https://sansathan.io" class="text-primary">Sans Athan Group</a>
			</div>
		{/if}
	</Sidebar.Footer>
</Sidebar.Root>
