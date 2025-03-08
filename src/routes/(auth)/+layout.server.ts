import { error, redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';
import PrivateApi from '@/services/api/private-api';
import { createPrivateClient } from '@/services/graphql/private-client';
import { ME } from '@/services/graphql/schema/users';
import type { MeQuery } from '@/services/graphql/__generated__/graphql';

export const load: LayoutServerLoad = async ({ cookies }) => {
	let accessToken = cookies.get('access_token');
	const refreshToken = cookies.get('refresh_token');

	if (!refreshToken) {
		cookies.delete('access_token', {
			path: '/'
		});
		cookies.delete('refresh_token', {
			path: '/'
		});
		throw redirect(302, '/login');
	}

	const api = new PrivateApi();
	if (!accessToken) {
		const result = await api.refresh_token(refreshToken);
		if ('error' in result) {
			console.error(result.error);
			cookies.delete('access_token', {
				path: '/'
			});
			cookies.delete('refresh_token', {
				path: '/'
			});
			throw redirect(302, '/login');
		}
		accessToken = result.data.access_token;
	}

	const result = await api.check_auth(accessToken);
	if ('error' in result) {
		console.error(result.error);
		cookies.delete('access_token', {
			path: '/'
		});
		cookies.delete('refresh_token', {
			path: '/'
		});
		throw redirect(302, '/login');
	}

	const client = createPrivateClient(accessToken);
	const user = await client.query<MeQuery>(ME, {}).toPromise();

	if (!user.data?.me) {
		console.error('Failed to get user', user);
		throw error(500, 'Failed to get user');
	}

	return {
		me: user.data.me as MeQuery['me'],
		accessToken,
		refreshToken
	};
};
