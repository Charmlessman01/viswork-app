import { env } from '$env/dynamic/private';
import { trimUrl } from '@/utils';
import BaseApi, { type ApiResult } from './base';

/**
 * PrivateApi class extends the BaseApi to provide API services for private endpoints.
 *
 * It utilizes a private API URL and provides methods to interact with the API.
 *
 * Methods:
 * - csrf(target: 'login' | 'forgot'): Sends a POST request to get a CSRF token for the specified target.
 * - check_auth(token: string): Sends a GET request to check the authorization status using the provided token.
 * - refresh_token(token: string): Sends a PATCH request to refresh the access and refresh tokens using the provided token.
 *
 * If the PRIVATE_API_URL is not set, an error is thrown during instantiation.
 */
export default class PrivateApi extends BaseApi {
	/**
	 * PrivateApi constructor.
	 *
	 * Instantiates a new PrivateApi instance, using the PRIVATE_API_URL environment variable.
	 * If the variable is not set, an error is thrown.
	 *
	 * @throws {Error} If PRIVATE_API_URL is not set.
	 */
	constructor() {
		const url = env.PRIVATE_API_URL ?? '';
		if (!url) {
			throw new Error('PRIVATE_API_URL is not set');
		}
		super(trimUrl(url));
	}

	/**
	 * Sends a POST request to obtain a CSRF token for the specified target.
	 *
	 * @param {'login' | 'forgot'} target - The target for which the CSRF token is requested.
	 * @returns {Promise<ApiResult<string>>} A promise resolving to the CSRF token response.
	 */
	public csrf(target: 'login' | 'forgot'): Promise<ApiResult<string>> {
		return this.post('csrf', { target });
	}

	/**
	 * Sends a GET request to check the authorization status using the provided token.
	 *
	 * The request is sent to the `auth` endpoint and includes the `Authorization` header with the provided token.
	 *
	 * @param {string} token - The token to use for authorization.
	 * @returns {Promise<ApiResult<boolean>>} A promise resolving to a boolean indicating the authorization status.
	 */
	public check_auth(token: string): Promise<ApiResult<boolean>> {
		return this.get('auth', { Authorization: `Bearer ${token}` });
	}

	/**
	 * Sends a PATCH request to refresh the access and refresh tokens using the provided token.
	 *
	 * The request is sent to the `auth` endpoint and includes the `Authorization` header with the provided token.
	 * If the request is successful, the response contains a new `access_token` and `refresh_token`.
	 *
	 * @param {string} token - The token to use for authorization.
	 * @returns {Promise<ApiResult<{ access_token: string; refresh_token: string }>>} A promise resolving to the new tokens response.
	 */
	public refresh_token(
		token: string
	): Promise<ApiResult<{ access_token: string; refresh_token: string }>> {
		return this.patch('auth', undefined, { Authorization: `Bearer ${token}` });
	}
}
