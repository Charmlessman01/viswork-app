/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n\tquery VehicleAnalytics($span: AnalyticsSpan!, $cctvId: Id!) {\n\t\tvehicleChart(span: $span, cctvId: $cctvId) {\n\t\t\tdate\n\t\t\tcars\n\t\t\tmotorcycles\n\t\t\tbuses\n\t\t\ttrucks\n\t\t\tbikes\n\t\t}\n\t}\n": typeof types.VehicleAnalyticsDocument,
    "\n\tquery TotalDetections($classes: [String!]!, $startDate: DateTime!, $endDate: DateTime!) {\n\t\ttotalDetections(classes: $classes, startDate: $startDate, endDate: $endDate)\n\t}\n": typeof types.TotalDetectionsDocument,
    "\n\tquery Detections(\n\t\t$classes: [String!]!\n\t\t$limit: Int\n\t\t$offset: Int\n\t\t$startDate: DateTime!\n\t\t$endDate: DateTime!\n\t) {\n\t\tdetections(\n\t\t\tclasses: $classes\n\t\t\tlimit: $limit\n\t\t\toffset: $offset\n\t\t\tstartDate: $startDate\n\t\t\tendDate: $endDate\n\t\t) {\n\t\t\tid\n\t\t\tclass\n\t\t\ttimestamp\n\t\t\tcctv {\n\t\t\t\tname\n\t\t\t}\n\t\t}\n\t}\n": typeof types.DetectionsDocument,
    "\n\tquery CctvIdNames {\n\t\tcctvs {\n\t\t\tid\n\t\t\tname\n\t\t}\n\t}\n": typeof types.CctvIdNamesDocument,
    "\n\tquery DashboardStats {\n\t\tdashboardStats {\n\t\t\tcarThisMonth\n\t\t\tcarGrowth\n\t\t\tmotorcycleThisMonth\n\t\t\tmotorcycleGrowth\n\t\t\tpersonThisMonth\n\t\t\tpersonGrowth\n\t\t\tviolationThisMonth\n\t\t\tviolationGrowth\n\t\t}\n\t}\n": typeof types.DashboardStatsDocument,
    "\n\tquery DashboardChart {\n\t\tdashboardChart {\n\t\t\tdate\n\t\t\tvalue\t\n\t\t}\n\t}\t\n": typeof types.DashboardChartDocument,
    "\n\tquery Me {\n\t\tme {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tavatarId\n\t\t\t\tname\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t\tpermissions\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n": typeof types.MeDocument,
};
const documents: Documents = {
    "\n\tquery VehicleAnalytics($span: AnalyticsSpan!, $cctvId: Id!) {\n\t\tvehicleChart(span: $span, cctvId: $cctvId) {\n\t\t\tdate\n\t\t\tcars\n\t\t\tmotorcycles\n\t\t\tbuses\n\t\t\ttrucks\n\t\t\tbikes\n\t\t}\n\t}\n": types.VehicleAnalyticsDocument,
    "\n\tquery TotalDetections($classes: [String!]!, $startDate: DateTime!, $endDate: DateTime!) {\n\t\ttotalDetections(classes: $classes, startDate: $startDate, endDate: $endDate)\n\t}\n": types.TotalDetectionsDocument,
    "\n\tquery Detections(\n\t\t$classes: [String!]!\n\t\t$limit: Int\n\t\t$offset: Int\n\t\t$startDate: DateTime!\n\t\t$endDate: DateTime!\n\t) {\n\t\tdetections(\n\t\t\tclasses: $classes\n\t\t\tlimit: $limit\n\t\t\toffset: $offset\n\t\t\tstartDate: $startDate\n\t\t\tendDate: $endDate\n\t\t) {\n\t\t\tid\n\t\t\tclass\n\t\t\ttimestamp\n\t\t\tcctv {\n\t\t\t\tname\n\t\t\t}\n\t\t}\n\t}\n": types.DetectionsDocument,
    "\n\tquery CctvIdNames {\n\t\tcctvs {\n\t\t\tid\n\t\t\tname\n\t\t}\n\t}\n": types.CctvIdNamesDocument,
    "\n\tquery DashboardStats {\n\t\tdashboardStats {\n\t\t\tcarThisMonth\n\t\t\tcarGrowth\n\t\t\tmotorcycleThisMonth\n\t\t\tmotorcycleGrowth\n\t\t\tpersonThisMonth\n\t\t\tpersonGrowth\n\t\t\tviolationThisMonth\n\t\t\tviolationGrowth\n\t\t}\n\t}\n": types.DashboardStatsDocument,
    "\n\tquery DashboardChart {\n\t\tdashboardChart {\n\t\t\tdate\n\t\t\tvalue\t\n\t\t}\n\t}\t\n": types.DashboardChartDocument,
    "\n\tquery Me {\n\t\tme {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tavatarId\n\t\t\t\tname\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t\tpermissions\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n": types.MeDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery VehicleAnalytics($span: AnalyticsSpan!, $cctvId: Id!) {\n\t\tvehicleChart(span: $span, cctvId: $cctvId) {\n\t\t\tdate\n\t\t\tcars\n\t\t\tmotorcycles\n\t\t\tbuses\n\t\t\ttrucks\n\t\t\tbikes\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery VehicleAnalytics($span: AnalyticsSpan!, $cctvId: Id!) {\n\t\tvehicleChart(span: $span, cctvId: $cctvId) {\n\t\t\tdate\n\t\t\tcars\n\t\t\tmotorcycles\n\t\t\tbuses\n\t\t\ttrucks\n\t\t\tbikes\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery TotalDetections($classes: [String!]!, $startDate: DateTime!, $endDate: DateTime!) {\n\t\ttotalDetections(classes: $classes, startDate: $startDate, endDate: $endDate)\n\t}\n"): (typeof documents)["\n\tquery TotalDetections($classes: [String!]!, $startDate: DateTime!, $endDate: DateTime!) {\n\t\ttotalDetections(classes: $classes, startDate: $startDate, endDate: $endDate)\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery Detections(\n\t\t$classes: [String!]!\n\t\t$limit: Int\n\t\t$offset: Int\n\t\t$startDate: DateTime!\n\t\t$endDate: DateTime!\n\t) {\n\t\tdetections(\n\t\t\tclasses: $classes\n\t\t\tlimit: $limit\n\t\t\toffset: $offset\n\t\t\tstartDate: $startDate\n\t\t\tendDate: $endDate\n\t\t) {\n\t\t\tid\n\t\t\tclass\n\t\t\ttimestamp\n\t\t\tcctv {\n\t\t\t\tname\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery Detections(\n\t\t$classes: [String!]!\n\t\t$limit: Int\n\t\t$offset: Int\n\t\t$startDate: DateTime!\n\t\t$endDate: DateTime!\n\t) {\n\t\tdetections(\n\t\t\tclasses: $classes\n\t\t\tlimit: $limit\n\t\t\toffset: $offset\n\t\t\tstartDate: $startDate\n\t\t\tendDate: $endDate\n\t\t) {\n\t\t\tid\n\t\t\tclass\n\t\t\ttimestamp\n\t\t\tcctv {\n\t\t\t\tname\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery CctvIdNames {\n\t\tcctvs {\n\t\t\tid\n\t\t\tname\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery CctvIdNames {\n\t\tcctvs {\n\t\t\tid\n\t\t\tname\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery DashboardStats {\n\t\tdashboardStats {\n\t\t\tcarThisMonth\n\t\t\tcarGrowth\n\t\t\tmotorcycleThisMonth\n\t\t\tmotorcycleGrowth\n\t\t\tpersonThisMonth\n\t\t\tpersonGrowth\n\t\t\tviolationThisMonth\n\t\t\tviolationGrowth\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery DashboardStats {\n\t\tdashboardStats {\n\t\t\tcarThisMonth\n\t\t\tcarGrowth\n\t\t\tmotorcycleThisMonth\n\t\t\tmotorcycleGrowth\n\t\t\tpersonThisMonth\n\t\t\tpersonGrowth\n\t\t\tviolationThisMonth\n\t\t\tviolationGrowth\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery DashboardChart {\n\t\tdashboardChart {\n\t\t\tdate\n\t\t\tvalue\t\n\t\t}\n\t}\t\n"): (typeof documents)["\n\tquery DashboardChart {\n\t\tdashboardChart {\n\t\t\tdate\n\t\t\tvalue\t\n\t\t}\n\t}\t\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery Me {\n\t\tme {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tavatarId\n\t\t\t\tname\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t\tpermissions\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery Me {\n\t\tme {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tavatarId\n\t\t\t\tname\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t\tpermissions\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;