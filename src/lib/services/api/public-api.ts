import { env } from '$env/dynamic/public';
import BaseApi, { type ApiResult } from './base';

export default class PublicApi extends BaseApi {
	constructor() {
		const url = env.PUBLIC_API_URL ?? '';
		if (!url) {
			throw new Error('PUBLIC_API_URL is not set');
		}
		super(url);
	}

	public login(
		email: string,
		password: string,
		remember: boolean,
		csrf: string
	): Promise<ApiResult<{ access_token: string; refresh_token: string }>> {
		return this.post('auth', { email, password, remember }, { 'X-CSRF-Token': csrf });
	}

	public logout(token: string): Promise<ApiResult<boolean>> {
		return this.delete('auth', { Authorization: `Bearer ${token}` });
	}
}
