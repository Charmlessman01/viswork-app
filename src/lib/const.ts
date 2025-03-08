import { env } from '$env/dynamic/public';

export const ZERO_ID = '000000000000000000000000';

export enum AppVariant {
	Sag = 'sag',
	DiskominfoNgk = 'diskominfoNgk'
}

export function getAppVariant() {
	const variant = env.PUBLIC_APP_VARIANT ?? 'sag';
	switch (variant) {
		case 'sag':
			return AppVariant.Sag;
		case 'diskominfoNgk':
			return AppVariant.DiskominfoNgk;
		default:
			return AppVariant.Sag;
	}
}
