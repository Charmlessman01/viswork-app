import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
	schema: 'http://localhost:1451/graphql',
	documents: ['src/**/*.ts'],
	ignoreNoDocuments: true,
	generates: {
		'./src/lib/services/graphql/__generated__/': {
			preset: 'client',
			config: {
				useTypeImports: true
			}
		},
		'./schema.graphql': {
			plugins: ['schema-ast'],
			config: {
				includeDirectives: true
			}
		}
	}
};

export default config;
