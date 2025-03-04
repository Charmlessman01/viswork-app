import type { MeQuery } from '@/services/graphql/__generated__/graphql';
import { getContext, setContext } from 'svelte';
import Provider from './provider.svelte';
import type { Writable } from 'svelte/store';

const CONTEXT_KEY = Symbol.for('auth-context');

interface AuthContext {
	access_token: Writable<string>;
	refresh_token: Writable<string>;
	me(): MeQuery['me'];
	accessToken(): string;
	refreshToken(): string;
}

export function createAuthContext(ctx: AuthContext) {
	setContext(CONTEXT_KEY, ctx);
}

export function useAuthContext() {
	return getContext(CONTEXT_KEY) as AuthContext;
}

export { Provider };
