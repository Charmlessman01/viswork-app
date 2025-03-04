<script lang="ts">
	import { env } from '$env/dynamic/public';
	import type { Snippet } from 'svelte';
	import { createGraphqlContext } from '.';
	import { cacheExchange, Client, fetchExchange } from '@urql/core';
	import { useAuthContext } from '../auth';

	type Props = {
		children: Snippet<[]>;
	};

	let { children }: Props = $props();
	const { accessToken } = useAuthContext();

	const apiUrl = env.PUBLIC_API_URL ?? '';
	const client = new Client({
		url: `${apiUrl}/graphql`,
		exchanges: [cacheExchange, fetchExchange],
		fetchOptions() {
			const token = accessToken();
			return {
				headers: {
					Authorization: `Bearer ${token}`
				}
			};
		}
	});

	createGraphqlContext({
		apiUrl,
		client
	});
</script>

{@render children()}
