<script lang="ts">
	import * as AuthContext from '@/context/auth';
	import * as GraphqlContext from '@/context/graphql';
	import * as Layout from '@/components/layout';
	import type { Snippet } from 'svelte';
	import type { LayoutProps } from './$types';

	type Props = {
		children?: Snippet<[]>;
	} & LayoutProps;

	let { data, children }: Props = $props();
</script>

<AuthContext.Provider me={data.me} accessToken={data.accessToken} refreshToken={data.refreshToken}>
	<GraphqlContext.Provider>
		<Layout.Root>
			{@render children?.()}
		</Layout.Root>
	</GraphqlContext.Provider>
</AuthContext.Provider>
