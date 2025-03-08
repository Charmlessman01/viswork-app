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
    "\n\tquery CrowdAnalytics($span: AnalyticsSpan!, $cctvId: Id!) {\n\t\tcrowdChart(span: $span, cctvId: $cctvId) {\n\t\t\tdate\n\t\t\tunknown\n\t\t\tmale\n\t\t\tfemale\n\t\t}\n\t}\n": typeof types.CrowdAnalyticsDocument,
    "\n\tquery TotalDetections($classes: [String!]!, $startDate: DateTime!, $endDate: DateTime!) {\n\t\ttotalDetections(classes: $classes, startDate: $startDate, endDate: $endDate)\n\t}\n": typeof types.TotalDetectionsDocument,
    "\n\tquery Detections(\n\t\t$classes: [String!]!\n\t\t$limit: Int\n\t\t$offset: Int\n\t\t$startDate: DateTime!\n\t\t$endDate: DateTime!\n\t) {\n\t\tdetections(\n\t\t\tclasses: $classes\n\t\t\tlimit: $limit\n\t\t\toffset: $offset\n\t\t\tstartDate: $startDate\n\t\t\tendDate: $endDate\n\t\t) {\n\t\t\tid\n\t\t\tclass\n\t\t\ttimestamp\n\t\t\tcctv {\n\t\t\t\tname\n\t\t\t}\n\t\t}\n\t}\n": typeof types.DetectionsDocument,
    "\n\tquery CctvIdNames {\n\t\tcctvs {\n\t\t\tid\n\t\t\tname\n\t\t}\n\t}\n": typeof types.CctvIdNamesDocument,
    "\n\tquery AllCctvs {\n\t\tcctvs {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\trtsp\n\t\t\tstatus\n\t\t}\n\t}\n": typeof types.AllCctvsDocument,
    "\n\tmutation AddCctv($name: String!, $description: String, $rtsp: String!) {\n\t\taddCctv(name: $name, description: $description, rtsp: $rtsp) {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\trtsp\n\t\t\tstatus\n\t\t}\n\t}\n": typeof types.AddCctvDocument,
    "\n\tmutation DeleteCctv($id: Id!) {\n\t\tdeleteCctv(id: $id)\n\t}\n": typeof types.DeleteCctvDocument,
    "\n\tmutation UpdateCctv($id: Id!, $name: String!, $description: String, $rtsp: String!) {\n\t\tupdateCctv(id: $id, name: $name, description: $description, rtsp: $rtsp)\n\t}\n": typeof types.UpdateCctvDocument,
    "\n\tquery DashboardStats {\n\t\tdashboardStats {\n\t\t\tcarThisMonth\n\t\t\tcarGrowth\n\t\t\tmotorcycleThisMonth\n\t\t\tmotorcycleGrowth\n\t\t\tpersonThisMonth\n\t\t\tpersonGrowth\n\t\t\tviolationThisMonth\n\t\t\tviolationGrowth\n\t\t}\n\t}\n": typeof types.DashboardStatsDocument,
    "\n\tquery DashboardChart {\n\t\tdashboardChart {\n\t\t\tdate\n\t\t\tvalue\n\t\t}\n\t}\n": typeof types.DashboardChartDocument,
    "\n\tsubscription DetectionStreams {\n\t\tdetections {\n\t\t\tid\n\t\t\tclass\n\t\t\ttimestamp\n\t\t\tcctvId\n\t\t\tcctv {\n\t\t\t\tname\n\t\t\t}\n\t\t}\n\t}\n": typeof types.DetectionStreamsDocument,
    "\n\tquery AllRoles {\n\t\troles {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\tpermissions\n\t\t}\n\t}\n": typeof types.AllRolesDocument,
    "\n\tmutation AddRole($name: String!, $description: String, $permissions: [Permission!]!) {\n\t\tcreateRole(name: $name, description: $description, permissions: $permissions) {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\tpermissions\n\t\t}\n\t}\n": typeof types.AddRoleDocument,
    "\n\tmutation DeleteRole($id: Id!) {\n\t\tdeleteRole(id: $id)\n\t}\n": typeof types.DeleteRoleDocument,
    "\n\tmutation UpdateRole(\n\t\t$id: Id!\n\t\t$name: String!\n\t\t$description: String\n\t\t$permissions: [Permission!]!\n\t) {\n\t\tupdateRole(id: $id, name: $name, description: $description, permissions: $permissions)\n\t}\n": typeof types.UpdateRoleDocument,
    "\n\tquery System {\n\t\tsystem {\n\t\t\tcpu\n\t\t\tgpus\n\t\t\tdiskTotal\n\t\t\tdiskUsed\n\t\t\tmemoryTotal\n\t\t\tmemoryUsed\n\t\t\tos\n\t\t\tversion\n\t\t}\n\t}\n": typeof types.SystemDocument,
    "\n\tquery Me {\n\t\tme {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tavatarId\n\t\t\t\tname\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t\tpermissions\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n": typeof types.MeDocument,
    "\n\tquery AllUsers {\n\t\tusers {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tname\n\t\t\t\tavatarId\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n": typeof types.AllUsersDocument,
    "\n\tmutation AddUser($email: String!, $name: String!, $roleId: Id!, $hidden: Boolean) {\n\t\tcreateUser(email: $email, name: $name, roleId: $roleId, hidden: $hidden) {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tname\n\t\t\t\tavatarId\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n": typeof types.AddUserDocument,
    "\n\tmutation DeleteUser($id: Id!) {\n\t\tdeleteUser(id: $id)\n\t}\n": typeof types.DeleteUserDocument,
    "\n\tmutation UpdateUser($id: Id!, $email: String, $name: String, $roleId: Id, $hidden: Boolean) {\n\t\tupdateUser(id: $id, email: $email, name: $name, roleId: $roleId, hidden: $hidden)\n\t}\n": typeof types.UpdateUserDocument,
    "\n\tmutation changeUserAvatar($file: Upload!) {\n\t\tchangeUserAvatar(avatar: $file)\n\t}\n": typeof types.ChangeUserAvatarDocument,
    "\n\tmutation changeUserEmail($email: String!) {\n\t\tchangeUserEmail(email: $email)\n\t}\n": typeof types.ChangeUserEmailDocument,
    "\n\tmutation changeUserName($name: String!) {\n\t\tchangeUserName(name: $name)\n\t}\n": typeof types.ChangeUserNameDocument,
    "\n\tmutation changeUserPassword($password: String!, $newPassword: String!) {\n\t\tchangeUserPassword(oldPassword: $password, password: $newPassword)\n\t}\n": typeof types.ChangeUserPasswordDocument,
};
const documents: Documents = {
    "\n\tquery VehicleAnalytics($span: AnalyticsSpan!, $cctvId: Id!) {\n\t\tvehicleChart(span: $span, cctvId: $cctvId) {\n\t\t\tdate\n\t\t\tcars\n\t\t\tmotorcycles\n\t\t\tbuses\n\t\t\ttrucks\n\t\t\tbikes\n\t\t}\n\t}\n": types.VehicleAnalyticsDocument,
    "\n\tquery CrowdAnalytics($span: AnalyticsSpan!, $cctvId: Id!) {\n\t\tcrowdChart(span: $span, cctvId: $cctvId) {\n\t\t\tdate\n\t\t\tunknown\n\t\t\tmale\n\t\t\tfemale\n\t\t}\n\t}\n": types.CrowdAnalyticsDocument,
    "\n\tquery TotalDetections($classes: [String!]!, $startDate: DateTime!, $endDate: DateTime!) {\n\t\ttotalDetections(classes: $classes, startDate: $startDate, endDate: $endDate)\n\t}\n": types.TotalDetectionsDocument,
    "\n\tquery Detections(\n\t\t$classes: [String!]!\n\t\t$limit: Int\n\t\t$offset: Int\n\t\t$startDate: DateTime!\n\t\t$endDate: DateTime!\n\t) {\n\t\tdetections(\n\t\t\tclasses: $classes\n\t\t\tlimit: $limit\n\t\t\toffset: $offset\n\t\t\tstartDate: $startDate\n\t\t\tendDate: $endDate\n\t\t) {\n\t\t\tid\n\t\t\tclass\n\t\t\ttimestamp\n\t\t\tcctv {\n\t\t\t\tname\n\t\t\t}\n\t\t}\n\t}\n": types.DetectionsDocument,
    "\n\tquery CctvIdNames {\n\t\tcctvs {\n\t\t\tid\n\t\t\tname\n\t\t}\n\t}\n": types.CctvIdNamesDocument,
    "\n\tquery AllCctvs {\n\t\tcctvs {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\trtsp\n\t\t\tstatus\n\t\t}\n\t}\n": types.AllCctvsDocument,
    "\n\tmutation AddCctv($name: String!, $description: String, $rtsp: String!) {\n\t\taddCctv(name: $name, description: $description, rtsp: $rtsp) {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\trtsp\n\t\t\tstatus\n\t\t}\n\t}\n": types.AddCctvDocument,
    "\n\tmutation DeleteCctv($id: Id!) {\n\t\tdeleteCctv(id: $id)\n\t}\n": types.DeleteCctvDocument,
    "\n\tmutation UpdateCctv($id: Id!, $name: String!, $description: String, $rtsp: String!) {\n\t\tupdateCctv(id: $id, name: $name, description: $description, rtsp: $rtsp)\n\t}\n": types.UpdateCctvDocument,
    "\n\tquery DashboardStats {\n\t\tdashboardStats {\n\t\t\tcarThisMonth\n\t\t\tcarGrowth\n\t\t\tmotorcycleThisMonth\n\t\t\tmotorcycleGrowth\n\t\t\tpersonThisMonth\n\t\t\tpersonGrowth\n\t\t\tviolationThisMonth\n\t\t\tviolationGrowth\n\t\t}\n\t}\n": types.DashboardStatsDocument,
    "\n\tquery DashboardChart {\n\t\tdashboardChart {\n\t\t\tdate\n\t\t\tvalue\n\t\t}\n\t}\n": types.DashboardChartDocument,
    "\n\tsubscription DetectionStreams {\n\t\tdetections {\n\t\t\tid\n\t\t\tclass\n\t\t\ttimestamp\n\t\t\tcctvId\n\t\t\tcctv {\n\t\t\t\tname\n\t\t\t}\n\t\t}\n\t}\n": types.DetectionStreamsDocument,
    "\n\tquery AllRoles {\n\t\troles {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\tpermissions\n\t\t}\n\t}\n": types.AllRolesDocument,
    "\n\tmutation AddRole($name: String!, $description: String, $permissions: [Permission!]!) {\n\t\tcreateRole(name: $name, description: $description, permissions: $permissions) {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\tpermissions\n\t\t}\n\t}\n": types.AddRoleDocument,
    "\n\tmutation DeleteRole($id: Id!) {\n\t\tdeleteRole(id: $id)\n\t}\n": types.DeleteRoleDocument,
    "\n\tmutation UpdateRole(\n\t\t$id: Id!\n\t\t$name: String!\n\t\t$description: String\n\t\t$permissions: [Permission!]!\n\t) {\n\t\tupdateRole(id: $id, name: $name, description: $description, permissions: $permissions)\n\t}\n": types.UpdateRoleDocument,
    "\n\tquery System {\n\t\tsystem {\n\t\t\tcpu\n\t\t\tgpus\n\t\t\tdiskTotal\n\t\t\tdiskUsed\n\t\t\tmemoryTotal\n\t\t\tmemoryUsed\n\t\t\tos\n\t\t\tversion\n\t\t}\n\t}\n": types.SystemDocument,
    "\n\tquery Me {\n\t\tme {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tavatarId\n\t\t\t\tname\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t\tpermissions\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n": types.MeDocument,
    "\n\tquery AllUsers {\n\t\tusers {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tname\n\t\t\t\tavatarId\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n": types.AllUsersDocument,
    "\n\tmutation AddUser($email: String!, $name: String!, $roleId: Id!, $hidden: Boolean) {\n\t\tcreateUser(email: $email, name: $name, roleId: $roleId, hidden: $hidden) {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tname\n\t\t\t\tavatarId\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n": types.AddUserDocument,
    "\n\tmutation DeleteUser($id: Id!) {\n\t\tdeleteUser(id: $id)\n\t}\n": types.DeleteUserDocument,
    "\n\tmutation UpdateUser($id: Id!, $email: String, $name: String, $roleId: Id, $hidden: Boolean) {\n\t\tupdateUser(id: $id, email: $email, name: $name, roleId: $roleId, hidden: $hidden)\n\t}\n": types.UpdateUserDocument,
    "\n\tmutation changeUserAvatar($file: Upload!) {\n\t\tchangeUserAvatar(avatar: $file)\n\t}\n": types.ChangeUserAvatarDocument,
    "\n\tmutation changeUserEmail($email: String!) {\n\t\tchangeUserEmail(email: $email)\n\t}\n": types.ChangeUserEmailDocument,
    "\n\tmutation changeUserName($name: String!) {\n\t\tchangeUserName(name: $name)\n\t}\n": types.ChangeUserNameDocument,
    "\n\tmutation changeUserPassword($password: String!, $newPassword: String!) {\n\t\tchangeUserPassword(oldPassword: $password, password: $newPassword)\n\t}\n": types.ChangeUserPasswordDocument,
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
export function graphql(source: "\n\tquery CrowdAnalytics($span: AnalyticsSpan!, $cctvId: Id!) {\n\t\tcrowdChart(span: $span, cctvId: $cctvId) {\n\t\t\tdate\n\t\t\tunknown\n\t\t\tmale\n\t\t\tfemale\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery CrowdAnalytics($span: AnalyticsSpan!, $cctvId: Id!) {\n\t\tcrowdChart(span: $span, cctvId: $cctvId) {\n\t\t\tdate\n\t\t\tunknown\n\t\t\tmale\n\t\t\tfemale\n\t\t}\n\t}\n"];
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
export function graphql(source: "\n\tquery AllCctvs {\n\t\tcctvs {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\trtsp\n\t\t\tstatus\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery AllCctvs {\n\t\tcctvs {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\trtsp\n\t\t\tstatus\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AddCctv($name: String!, $description: String, $rtsp: String!) {\n\t\taddCctv(name: $name, description: $description, rtsp: $rtsp) {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\trtsp\n\t\t\tstatus\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AddCctv($name: String!, $description: String, $rtsp: String!) {\n\t\taddCctv(name: $name, description: $description, rtsp: $rtsp) {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\trtsp\n\t\t\tstatus\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation DeleteCctv($id: Id!) {\n\t\tdeleteCctv(id: $id)\n\t}\n"): (typeof documents)["\n\tmutation DeleteCctv($id: Id!) {\n\t\tdeleteCctv(id: $id)\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UpdateCctv($id: Id!, $name: String!, $description: String, $rtsp: String!) {\n\t\tupdateCctv(id: $id, name: $name, description: $description, rtsp: $rtsp)\n\t}\n"): (typeof documents)["\n\tmutation UpdateCctv($id: Id!, $name: String!, $description: String, $rtsp: String!) {\n\t\tupdateCctv(id: $id, name: $name, description: $description, rtsp: $rtsp)\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery DashboardStats {\n\t\tdashboardStats {\n\t\t\tcarThisMonth\n\t\t\tcarGrowth\n\t\t\tmotorcycleThisMonth\n\t\t\tmotorcycleGrowth\n\t\t\tpersonThisMonth\n\t\t\tpersonGrowth\n\t\t\tviolationThisMonth\n\t\t\tviolationGrowth\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery DashboardStats {\n\t\tdashboardStats {\n\t\t\tcarThisMonth\n\t\t\tcarGrowth\n\t\t\tmotorcycleThisMonth\n\t\t\tmotorcycleGrowth\n\t\t\tpersonThisMonth\n\t\t\tpersonGrowth\n\t\t\tviolationThisMonth\n\t\t\tviolationGrowth\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery DashboardChart {\n\t\tdashboardChart {\n\t\t\tdate\n\t\t\tvalue\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery DashboardChart {\n\t\tdashboardChart {\n\t\t\tdate\n\t\t\tvalue\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tsubscription DetectionStreams {\n\t\tdetections {\n\t\t\tid\n\t\t\tclass\n\t\t\ttimestamp\n\t\t\tcctvId\n\t\t\tcctv {\n\t\t\t\tname\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tsubscription DetectionStreams {\n\t\tdetections {\n\t\t\tid\n\t\t\tclass\n\t\t\ttimestamp\n\t\t\tcctvId\n\t\t\tcctv {\n\t\t\t\tname\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery AllRoles {\n\t\troles {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\tpermissions\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery AllRoles {\n\t\troles {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\tpermissions\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AddRole($name: String!, $description: String, $permissions: [Permission!]!) {\n\t\tcreateRole(name: $name, description: $description, permissions: $permissions) {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\tpermissions\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AddRole($name: String!, $description: String, $permissions: [Permission!]!) {\n\t\tcreateRole(name: $name, description: $description, permissions: $permissions) {\n\t\t\tid\n\t\t\tname\n\t\t\tdescription\n\t\t\tpermissions\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation DeleteRole($id: Id!) {\n\t\tdeleteRole(id: $id)\n\t}\n"): (typeof documents)["\n\tmutation DeleteRole($id: Id!) {\n\t\tdeleteRole(id: $id)\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UpdateRole(\n\t\t$id: Id!\n\t\t$name: String!\n\t\t$description: String\n\t\t$permissions: [Permission!]!\n\t) {\n\t\tupdateRole(id: $id, name: $name, description: $description, permissions: $permissions)\n\t}\n"): (typeof documents)["\n\tmutation UpdateRole(\n\t\t$id: Id!\n\t\t$name: String!\n\t\t$description: String\n\t\t$permissions: [Permission!]!\n\t) {\n\t\tupdateRole(id: $id, name: $name, description: $description, permissions: $permissions)\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery System {\n\t\tsystem {\n\t\t\tcpu\n\t\t\tgpus\n\t\t\tdiskTotal\n\t\t\tdiskUsed\n\t\t\tmemoryTotal\n\t\t\tmemoryUsed\n\t\t\tos\n\t\t\tversion\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery System {\n\t\tsystem {\n\t\t\tcpu\n\t\t\tgpus\n\t\t\tdiskTotal\n\t\t\tdiskUsed\n\t\t\tmemoryTotal\n\t\t\tmemoryUsed\n\t\t\tos\n\t\t\tversion\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery Me {\n\t\tme {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tavatarId\n\t\t\t\tname\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t\tpermissions\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery Me {\n\t\tme {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tavatarId\n\t\t\t\tname\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t\tpermissions\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery AllUsers {\n\t\tusers {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tname\n\t\t\t\tavatarId\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery AllUsers {\n\t\tusers {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tname\n\t\t\t\tavatarId\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AddUser($email: String!, $name: String!, $roleId: Id!, $hidden: Boolean) {\n\t\tcreateUser(email: $email, name: $name, roleId: $roleId, hidden: $hidden) {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tname\n\t\t\t\tavatarId\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AddUser($email: String!, $name: String!, $roleId: Id!, $hidden: Boolean) {\n\t\tcreateUser(email: $email, name: $name, roleId: $roleId, hidden: $hidden) {\n\t\t\tid\n\t\t\temail\n\t\t\thidden\n\t\t\tdata {\n\t\t\t\tname\n\t\t\t\tavatarId\n\t\t\t\trole {\n\t\t\t\t\tid\n\t\t\t\t\tname\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation DeleteUser($id: Id!) {\n\t\tdeleteUser(id: $id)\n\t}\n"): (typeof documents)["\n\tmutation DeleteUser($id: Id!) {\n\t\tdeleteUser(id: $id)\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UpdateUser($id: Id!, $email: String, $name: String, $roleId: Id, $hidden: Boolean) {\n\t\tupdateUser(id: $id, email: $email, name: $name, roleId: $roleId, hidden: $hidden)\n\t}\n"): (typeof documents)["\n\tmutation UpdateUser($id: Id!, $email: String, $name: String, $roleId: Id, $hidden: Boolean) {\n\t\tupdateUser(id: $id, email: $email, name: $name, roleId: $roleId, hidden: $hidden)\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation changeUserAvatar($file: Upload!) {\n\t\tchangeUserAvatar(avatar: $file)\n\t}\n"): (typeof documents)["\n\tmutation changeUserAvatar($file: Upload!) {\n\t\tchangeUserAvatar(avatar: $file)\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation changeUserEmail($email: String!) {\n\t\tchangeUserEmail(email: $email)\n\t}\n"): (typeof documents)["\n\tmutation changeUserEmail($email: String!) {\n\t\tchangeUserEmail(email: $email)\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation changeUserName($name: String!) {\n\t\tchangeUserName(name: $name)\n\t}\n"): (typeof documents)["\n\tmutation changeUserName($name: String!) {\n\t\tchangeUserName(name: $name)\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation changeUserPassword($password: String!, $newPassword: String!) {\n\t\tchangeUserPassword(oldPassword: $password, password: $newPassword)\n\t}\n"): (typeof documents)["\n\tmutation changeUserPassword($password: String!, $newPassword: String!) {\n\t\tchangeUserPassword(oldPassword: $password, password: $newPassword)\n\t}\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;