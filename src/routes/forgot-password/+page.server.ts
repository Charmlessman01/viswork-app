import PrivateApi from '@/services/api/private-api';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const api = new PrivateApi();
	const csrf = await api.csrf('forgot');
	if ('error' in csrf) throw error(csrf.status, csrf.error);
	return {
		csrf: csrf.data
	};
};
