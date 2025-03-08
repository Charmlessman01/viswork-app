import { env } from '$env/dynamic/private';
import { trimUrl } from '@/utils';
import { cacheExchange, Client, fetchExchange } from '@urql/core';

export function createPrivateClient(accessToken: string) {
	const url = env.PRIVATE_API_URL ?? '';
	return new Client({
		url: `${trimUrl(url)}/graphql`,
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
