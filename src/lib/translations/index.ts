import i18n, { type Config } from 'sveltekit-i18n';

/**
 * The default locale used for translations.
 */
export const defaultLocale = 'en';

/**
 * A mapping of locales to their names in each locale.
 */
const languageNames = {
	en: {
		en: 'English',
		id: 'Indonesian'
	},
	id: {
		en: 'Inggris',
		id: 'Indonesia'
	}
};

/**
 * Creates a translation loader for a given locale and key.
 *
 * The loader will import the translation file at
 * `./<locale>/<key>.json` and return the default export. If the file
 * cannot be loaded, it will log an error and return an empty object.
 *
 * @param locale The locale to load for.
 * @param key The key to load.
 * @param routes The routes to load the translation for. If not provided,
 * the translation will be loaded for all routes.
 * @returns A translation loader.
 */
const createLoader = (locale: string, key: string, routes?: string[]) => ({
	locale,
	key,
	routes,
	loader: async () => {
		try {
			return (await import(`./${locale}/${key}.json`)).default;
		} catch (error) {
			console.error('Error loading translation:', error);
			return {};
		}
	}
});

const config: Config<Record<string, unknown>> = {
	translations: languageNames,
	log: {
		level: 'error'
	},
	loaders: [
		createLoader('en', 'common'),
		createLoader('id', 'common'),
		createLoader('en', 'error'),
		createLoader('id', 'error'),
		createLoader('en', 'login', ['/login', '/forgot-password']),
		createLoader('id', 'login', ['/login', '/forgot-password']),
		createLoader('en', 'forgot-password', ['/forgot-password']),
		createLoader('id', 'forgot-password', ['/forgot-password']),
		createLoader('en', 'dashboard', ['/']),
		createLoader('id', 'dashboard', ['/']),
		createLoader('en', 'analytics', ['/analytics']),
		createLoader('id', 'analytics', ['/analytics']),
		createLoader('en', 'cctv', ['/cctv']),
		createLoader('id', 'cctv', ['/cctv']),
		createLoader('en', 'role', ['/role']),
		createLoader('id', 'role', ['/role']),
		createLoader('en', 'user', ['/user']),
		createLoader('id', 'user', ['/user']),
		createLoader('en', 'streaming', ['/streaming']),
		createLoader('id', 'streaming', ['/streaming']),
		createLoader('en', 'system', ['/system']),
		createLoader('id', 'system', ['/system']),
		createLoader('en', 'profile', ['/profile']),
		createLoader('id', 'profile', ['/profile'])
	]
};

const {
	t,
	locale,
	locales,
	loading,
	translations,
	loadTranslations,
	addTranslations,
	setRoute,
	setLocale
} = new i18n(config);
loading.subscribe(($loading) => {
	if ($loading) {
		console.log('loading translation...');
	}
});

export {
	t,
	locale,
	locales,
	loading,
	translations,
	loadTranslations,
	addTranslations,
	setRoute,
	setLocale
};
