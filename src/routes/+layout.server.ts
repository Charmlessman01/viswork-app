import { defaultLocale, loadTranslations, translations } from '@/translations';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ url, cookies, request }) => {
	const { pathname } = url;
	const requestLocaleValue = request.headers.get('accept-language');
	const requestLocale = requestLocaleValue
		? requestLocaleValue.includes('id')
			? 'id'
			: 'en'
		: undefined;
	const initLocale = cookies.get('locale') || requestLocale || defaultLocale;
	cookies.set('locale', initLocale, {
		path: '/',
		httpOnly: true
	});

	await loadTranslations(initLocale);
	return {
		i18n: {
			locale: initLocale,
			route: pathname
		},
		translations: translations.get()
	};
};
