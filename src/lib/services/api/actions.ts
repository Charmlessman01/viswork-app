/* eslint-disable @typescript-eslint/no-unused-vars */
export async function setCookies(
	access_token: string,
	refresh_token: string,
	remember: boolean
): Promise<boolean> {
	try {
		const res = await fetch('/actions', {
			method: 'POST',
			body: JSON.stringify({ access_token, refresh_token, remember })
		});

		return res.ok;
	} catch (error) {
		return false;
	}
}

export async function check_auth(): Promise<{ ok: boolean; access_token?: string }> {
	try {
		const res = await fetch('/actions', {
			method: 'GET'
		});

		const json: { status: number; access_token?: string } = await res.json();
		if (json.status === 200) {
			return { ok: true, access_token: json.access_token };
		}
		return { ok: false };
	} catch (error) {
		return { ok: false };
	}
}

export async function set_locale(locale: string): Promise<boolean> {
	try {
		const res = await fetch('/actions/locale', {
			method: 'POST',
			body: JSON.stringify({ locale })
		});

		return res.ok;
	} catch (error) {
		return false;
	}
}
