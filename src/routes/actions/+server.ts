import PrivateApi from '@/services/api/private-api.js';
import { json, type Cookies } from '@sveltejs/kit';

export const POST = async ({ request, cookies }) => {
	const data = await request.json();
	const remember = data.remember ?? false;
	const refresh_token = data.refresh_token ?? '';
	const access_token = data.access_token ?? '';

	// the expiration of access token is 15 minutes from now
	const access_token_exp = new Date(Date.now() + 15 * 60 * 1000);

	// if remember is true, the expiration date of the refresh token is set to 30 days from now
	// if remember is false, the expiration date of the refresh token is set to 1 day from now
	const refresh_token_exp = remember
		? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
		: new Date(Date.now() + 24 * 60 * 60 * 1000);

	cookies.set('access_token', access_token, {
		path: '/',
		httpOnly: true,
		expires: access_token_exp
	});

	cookies.set('refresh_token', refresh_token, {
		path: '/',
		httpOnly: true,
		expires: refresh_token_exp
	});

	return json({ success: true });
};

export const GET = async ({ cookies }) => {
	const access_token = cookies.get('access_token');
	const refresh_token = cookies.get('refresh_token');

	if (!refresh_token) {
		clearTokens(cookies);
		return json({ status: 401 });
	}

	const client = new PrivateApi();

	if (!access_token) {
		return await handleTokenRefresh(client, cookies, refresh_token);
	}

	const authResult = await client.check_auth(access_token);
	if ('error' in authResult) {
		if (authResult.status === 401) {
			return await handleTokenRefresh(client, cookies, refresh_token);
		}
		clearTokens(cookies);
		return json({ status: 401 });
	}

	return json({ status: 200 });
};

async function handleTokenRefresh(client: PrivateApi, cookies: Cookies, refresh_token: string) {
	const result = await client.refresh_token(refresh_token);
	if ('error' in result) {
		clearTokens(cookies);
		return json({ status: 401 });
	}

	cookies.set('access_token', result.data.access_token, {
		path: '/',
		httpOnly: true,
		expires: new Date(Date.now() + 15 * 60 * 1000)
	});

	return json({ status: 200, access_token: result.data.access_token });
}

function clearTokens(cookies: Cookies) {
	cookies.delete('access_token', { path: '/' });
	cookies.delete('refresh_token', { path: '/' });
}
