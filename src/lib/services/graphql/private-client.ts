import { env } from '$env/dynamic/private';
import { cacheExchange, Client, fetchExchange } from '@urql/core';

export function createPrivateClient(accessToken: string) {
	return new Client({
		url: `${env.PRIVATE_API_URL ?? ''}/graphql`,
		exchanges: [cacheExchange, fetchExchange],
		fetchOptions: () => {
			return {
				headers: {
					Authorization: `Bearer ${accessToken}`
				}
			};
		}
	});
}
