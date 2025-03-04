<script lang="ts">
	import type { MeQuery } from '@/services/graphql/__generated__/graphql';
	import { onMount, type Snippet } from 'svelte';
	import { get, writable } from 'svelte/store';
	import { createAuthContext } from '.';
	import { check_auth } from '@/services/api/actions';

	type Props = {
		me: MeQuery['me'];
		accessToken: string;
		refreshToken: string;
		children: Snippet<[]>;
	};

	const { me, accessToken, refreshToken, children }: Props = $props();

	const at = writable(accessToken);
	const rt = writable(refreshToken);
	const currentUser = writable(me);

	createAuthContext({
		access_token: at,
		refresh_token: rt,
		me() {
			return get(currentUser);
		},
		accessToken() {
			return get(at);
		},
		refreshToken() {
			return get(rt);
		}
	});

	onMount(() => {
		// every 1 minute, check if the access token is still valid
		const intervalId = setInterval(async () => {
			const res = await check_auth();
			if (!res.ok) {
				window.location.reload();
			}
			if (res.access_token) {
				at.set(res.access_token);
			}
		}, 60 * 1000);

		return () => {
			clearInterval(intervalId);
		};
	});
</script>

{@render children()}
