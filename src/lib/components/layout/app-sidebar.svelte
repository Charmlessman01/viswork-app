<script lang="ts">
	import * as Sidebar from '@/components/ui/sidebar';
	import Logo from '@/components/images/logo.svelte';
	import { t } from '@/translations';
	import type { ComponentType } from 'svelte';
	import { ChartBar, Home, ParkingSquare, Video, type Icon } from 'lucide-svelte';
	import { page } from '$app/state';

	interface SidebarGroups {
		[key: string]: {
			name: string;
			icon: ComponentType<Icon>;
			route: string;
		}[];
	}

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
		]
	};

	const sidebar = Sidebar.useSidebar();
	const pathname = $derived.by(() => page.url.pathname);
</script>

<Sidebar.Root variant="inset" collapsible="icon">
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
</Sidebar.Root>
