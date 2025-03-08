<script lang="ts">
	import { env } from '$env/dynamic/public';
	import type { Snippet } from 'svelte';
	import { createGraphqlContext } from '.';
	import { cacheExchange, Client, fetchExchange, subscriptionExchange } from '@urql/core';
	import { useAuthContext } from '../auth';
	import { createClient as createWsClient } from 'graphql-ws';
	import { trimUrl } from '@/utils';

	type Props = {
		children: Snippet<[]>;
	};

	let { children }: Props = $props();
	const { accessToken } = useAuthContext();

	const apiUrl = trimUrl(env.PUBLIC_API_URL ?? '');
	const wsClient = createWsClient({ url: `${apiUrl}/graphql/ws` });
	const client = new Client({
		url: `${apiUrl}/graphql`,
		exchanges: [
			cacheExchange,
			fetchExchange,
			subscriptionExchange({
				forwardSubscription(request) {
					const input = { ...request, query: request.query || '' };
					return {
						subscribe(sink) {
							const unsubscribe = wsClient.subscribe(input, sink);
							return { unsubscribe };
						}
					};
				}
			})
		],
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
