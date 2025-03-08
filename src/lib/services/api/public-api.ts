import { env } from '$env/dynamic/public';
import { trimUrl } from '@/utils';
import BaseApi, { type ApiResult } from './base';

/**
 * PublicApi class extends the BaseApi to provide API services for public endpoints.
 *
 * It uses a public API URL and provides methods to interact with the API for
 * authentication and password management tasks.
 *
 * Methods:
 * - login(email: string, password: string, remember: boolean, csrf: string):
 *   Sends a POST request to authenticate a user with email and password.
 * - logout(token: string): Sends a DELETE request to log out the user.
 * - forgotPassword(email: string, csrf: string): Sends a POST request to initiate
 *   the password reset process by sending a reset token to the user's email.
 * - forgotPasswordOtp(otp: string, token: string): Sends a POST request to verify
 *   the OTP for password reset.
 * - forgotPasswordReset(password: string, token: string): Sends a POST request to reset
 *   the user's password using the provided token.
 *
 * If the PUBLIC_API_URL is not set, an error is thrown during instantiation.
 */
export default class PublicApi extends BaseApi {
	constructor() {
		const url = env.PUBLIC_API_URL ?? '';
		if (!url) {
			throw new Error('PUBLIC_API_URL is not set');
		}
		super(trimUrl(url));
	}

	/**
	 * Sends a POST request to authenticate a user with email and password.
	 *
	 * @param {string} email - The user's email.
	 * @param {string} password - The user's password.
	 * @param {boolean} remember - Whether to remember the user.
	 * @param {string} csrf - The CSRF token.
	 * @returns {Promise<ApiResult<{ access_token: string; refresh_token: string }>>} A promise resolving to the authentication result.
	 */
	public login(
		email: string,
		password: string,
		remember: boolean,
		csrf: string
	): Promise<ApiResult<{ access_token: string; refresh_token: string }>> {
		return this.post('auth', { email, password, remember }, { 'X-CSRF-Token': csrf });
	}

	/**
	 * Sends a DELETE request to log out the user.
	 *
	 * @param {string} token - The access token to use for authorization.
	 * @returns {Promise<ApiResult<boolean>>} A promise resolving to the logout result.
	 */
	public logout(token: string): Promise<ApiResult<boolean>> {
		return this.delete('auth', { Authorization: `Bearer ${token}` });
	}

	/**
	 * Sends a POST request to initiate the forgot password process for the given email.
	 *
	 * @param {string} email - The email address of the user who forgot their password.
	 * @param {string} csrf - The CSRF token for request validation.
	 * @returns {Promise<ApiResult<{ token: string }>>} A promise resolving to an object containing a token for further password reset steps.
	 */
	public forgotPassword(email: string, csrf: string): Promise<ApiResult<{ token: string }>> {
		return this.post('/forgot', { email }, { 'X-CSRF-Token': csrf });
	}

	/**
	 * Sends a POST request to verify the OTP for password reset.
	 *
	 * @param {string} otp - The one-time password to verify.
	 * @param {string} token - The token used for authorization.
	 * @returns {Promise<ApiResult<boolean>>} A promise resolving to a boolean indicating the verification result.
	 */
	public forgotPasswordOtp(otp: string, token: string): Promise<ApiResult<boolean>> {
		return this.post('/forgot/verify', { otp }, { Authorization: `Bearer ${token}` });
	}

	/**
	 * Sends a POST request to reset the user's password using the provided token.
	 *
	 * @param {string} password - The new password for the user.
	 * @param {string} token - The token used for authorization.
	 * @returns {Promise<ApiResult<boolean>>} A promise resolving to a boolean indicating the reset result.
	 */
	public forgotPasswordReset(password: string, token: string): Promise<ApiResult<boolean>> {
		return this.post('/forgot/reset', { password }, { Authorization: `Bearer ${token}` });
	}
}
