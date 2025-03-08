<script lang="ts">
	import * as Avatar from '@/components/ui/avatar';
	import { useAuthContext } from '@/context/auth';
	import { useGraphqlContext } from '@/context/graphql';
	import { cn } from '@/utils';

	const { apiUrl } = useGraphqlContext();
	const { me } = useAuthContext();

	type Props = {
		class?: string;
	};

	const { class: className }: Props = $props();
</script>

<Avatar.Root class={cn('size-6', className)}>
	<Avatar.Image src="{apiUrl}/files/avatar/{me.data.avatarId}" alt="avatar" />
	<Avatar.Fallback class="text-xs">
		{me.data.name?.slice(0, 2).toUpperCase()}
	</Avatar.Fallback>
</Avatar.Root>
