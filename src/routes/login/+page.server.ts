import PrivateApi from '@/services/api/private-api';
import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';

/**
 * Loads the CSRF token for the login page.
 *
 * Creates an instance of PrivateApi and requests a CSRF token for the 'login' target.
 * If the request results in an error, throws an error with the corresponding status and message.
 * Returns an object containing the CSRF token data.
 *
 * @returns {Promise<{ csrf: string }>} An object containing the CSRF token data.
 * @throws {Error} Throws an error if the CSRF token request fails.
 */
export const load: PageServerLoad = async () => {
	const api = new PrivateApi();
	const csrf = await api.csrf('login');
	if ('error' in csrf) throw error(csrf.status, csrf.error);
	return {
		csrf: csrf.data
	};
};
