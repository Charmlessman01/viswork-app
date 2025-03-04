import { getContext, setContext } from 'svelte';
import Provider from './provider.svelte';
import type { Client } from '@urql/core';

const CONTEXT_KEY = Symbol.for('graphql-context');

interface GraphqlContext {
	apiUrl: string;
	client: Client;
}

export function createGraphqlContext(ctx: GraphqlContext) {
	setContext(CONTEXT_KEY, ctx);
}

export function useGraphqlContext() {
	return getContext(CONTEXT_KEY) as GraphqlContext;
}

export { Provider };
