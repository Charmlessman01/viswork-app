/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
  Id: { input: any; output: any; }
  Upload: { input: any; output: any; }
};

export type Cctv = {
  __typename?: 'Cctv';
  /**
   * Returns the creation time of the CCTV.
   *
   * The creation time is the time at which the CCTV was created in the system.
   */
  createdAt: Scalars['DateTime']['output'];
  /**
   * Returns the description of the CCTV, if any.
   *
   * The description is a longer string that provides more information about the CCTV.
   */
  description?: Maybe<Scalars['String']['output']>;
  /** Returns the ID of the CCTV. */
  id: Scalars['Id']['output'];
  /**
   * Returns a list of license IDs associated with the CCTV.
   *
   * The licenses are represented as a vector of IDs.
   */
  licenses: Array<Scalars['Id']['output']>;
  /**
   * Returns the name of the CCTV.
   *
   * The name is a short string that identifies the CCTV.
   */
  name: Scalars['String']['output'];
  /** Returns the RTSP address of the CCTV. */
  rtsp: Scalars['String']['output'];
  /**
   * Returns the current status of the CCTV.
   *
   * The status is a string that is either "online" or "offline", and indicates whether the CCTV is currently active and
   * available.
   */
  status: CctvStatus;
  /**
   * Returns the time of the last update of the CCTV.
   *
   * The time of the last update is the time at which the CCTV was last updated in the system.
   */
  updatedAt: Scalars['DateTime']['output'];
};

export enum CctvStatus {
  Offline = 'OFFLINE',
  Online = 'ONLINE'
}

/**
 * Represents statistics for the dashboard page.
 *
 * This struct contains the number of detections for each category in the current month,
 * as well as the percentage growth from the last month. Categories include cars,
 * motorcycles, persons, and violations.
 *
 * - `car_this_month`: Number of car detections this month.
 * - `car_growth`: Percentage growth of car detections from last month.
 * - `motorcycle_this_month`: Number of motorcycle detections this month.
 * - `motorcycle_growth`: Percentage growth of motorcycle detections from last month.
 * - `person_this_month`: Number of person detections this month.
 * - `person_growth`: Percentage growth of person detections from last month.
 * - `violation_this_month`: Number of violation detections this month.
 * - `violation_growth`: Percentage growth of violation detections from last month.
 */
export type DashboardStats = {
  __typename?: 'DashboardStats';
  carGrowth: Scalars['Int']['output'];
  carThisMonth: Scalars['Int']['output'];
  motorcycleGrowth: Scalars['Int']['output'];
  motorcycleThisMonth: Scalars['Int']['output'];
  personGrowth: Scalars['Int']['output'];
  personThisMonth: Scalars['Int']['output'];
  violationGrowth: Scalars['Int']['output'];
  violationThisMonth: Scalars['Int']['output'];
};

export type Detection = {
  __typename?: 'Detection';
  /**
   * The CCTV that the detection belongs to.
   *
   * # Errors
   *
   * Returns `ModelError::other("no context")` if the database context is missing.
   * Returns `ModelError::other("failed to get cctv")` if there is an issue with
   * retrieving the CCTV from the database.
   */
  cctv?: Maybe<Cctv>;
  /** The ID of the CCTV that the detection belongs to. */
  cctvId: Scalars['Id']['output'];
  /**
   * The class of the detected object.
   *
   * # Return
   *
   * A reference to the class label of the detected object as a string.
   */
  class: Scalars['String']['output'];
  /**
   * The confidence score of the detection as a float between 0 and 1.
   *
   * # Return
   *
   * A reference to the confidence score of the detection as a float
   * between 0 and 1, where 0 is the least confident and 1 is the most
   * confident.
   */
  confidence: Scalars['Float']['output'];
  /** Unique identifier for the detection record */
  id: Scalars['Id']['output'];
  /**
   * The timestamp when the detection was recorded.
   *
   * # Return
   *
   * A reference to the timestamp when the detection was recorded as a
   * `DateTime` object.
   */
  timestamp: Scalars['DateTime']['output'];
  /**
   * The x-coordinate of the top-right corner of the bounding box
   *
   * # Return
   *
   * The x-coordinate of the top-right corner of the bounding box as a
   * float between 0 and 1, where 0 is the left edge of the image and 1 is
   * the right edge of the image.
   */
  xmax: Scalars['Float']['output'];
  /**
   * The x-coordinate of the bottom-left corner of the bounding box
   *
   * # Return
   *
   * The x-coordinate of the bottom-left corner of the bounding box as a
   * float between 0 and 1, where 0 is the left edge of the image and 1 is
   * the right edge of the image.
   */
  xmin: Scalars['Float']['output'];
  /**
   * The y-coordinate of the top-right corner of the bounding box
   *
   * # Return
   *
   * The y-coordinate of the top-right corner of the bounding box as a
   * float between 0 and 1, where 0 is the bottom edge of the image and 1 is
   * the top edge of the image.
   */
  ymax: Scalars['Float']['output'];
  /**
   * The y-coordinate of the bottom-left corner of the bounding box
   *
   * # Return
   *
   * The y-coordinate of the bottom-left corner of the bounding box as a
   * float between 0 and 1, where 0 is the bottom edge of the image and 1 is
   * the top edge of the image.
   */
  ymin: Scalars['Float']['output'];
};

/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type Mutation = {
  __typename?: 'Mutation';
  /**
   * Adds a new CCTV to the database.
   *
   * Requires the `CctvWrite` permission.
   *
   * # Errors
   *
   * Returns `GraphqlError::Unauthorized` if the user is not authenticated or does not have the
   * required permissions.
   * Returns `GraphqlError::LimitExceeded` if the maximum number of CCTVs is exceeded.
   * Returns `GraphqlError::ServerError` if there is an issue with inserting the CCTV in the
   * database.
   */
  addCctv: Cctv;
  /**
   * Changes the user's avatar.
   *
   * If the user is authenticated, their avatar is changed in the database.
   * Otherwise, an error is returned.
   *
   * # Errors
   *
   * If the user is not authenticated, an error is returned.
   * If the user does not have the required permissions, an error is returned.
   * If there is an issue with saving the avatar file or updating the user's avatar in the
   * database, an error is returned.
   */
  changeUserAvatar: Scalars['Boolean']['output'];
  /**
   * Changes the user's email.
   *
   * If the user is authenticated, their email is changed in the database.
   * Otherwise, an error is returned.
   *
   * # Errors
   *
   * If the user is not authenticated, an error is returned.
   * If the update of the user fails, an error is returned.
   */
  changeUserEmail: Scalars['Boolean']['output'];
  /**
   * Changes the user's name.
   *
   * If the user is authenticated, their name is changed in the database.
   * Otherwise, an error is returned.
   *
   * # Errors
   *
   * If the user is not authenticated, an error is returned.
   * If the update of the user fails, an error is returned.
   */
  changeUserName: Scalars['Boolean']['output'];
  /**
   * Changes the user's password.
   *
   * If the user is authenticated and provides a valid old password,
   * the new password is validated, hashed, and updated in the database.
   *
   * # Errors
   *
   * Returns `GraphqlError::InvalidPassword` if the new password is invalid.
   * Returns `GraphqlError::Unauthorized` if the user is not authenticated
   * or the old password does not match.
   * Returns `GraphqlError::ServerError` if there is an issue with hashing
   * the password or other server errors occur.
   */
  changeUserPassword: Scalars['Boolean']['output'];
  /**
   * Creates a new role.
   *
   * This function requires the `RoleWrite` permission.
   */
  createRole: Role;
  /**
   * Creates a new user.
   *
   * This function requires the `UserWrite` and `RoleRead` permissions.
   *
   * # Errors
   *
   * Returns `GraphqlError::InvalidEmail` if the email is invalid.
   * Returns `GraphqlError::EmailExists` if the email already exists in the database.
   * Returns `GraphqlError::InvalidRole` if the role does not exist in the database.
   * Returns `GraphqlError::ServerError` if there is an issue with hashing
   * the password or other server errors occur.
   */
  createUser: User;
  /**
   * Deletes a CCTV.
   *
   * Requires the `CctvWrite` permission.
   *
   * # Errors
   *
   * Returns `GraphqlError::Unauthorized` if the user is not authenticated or does not have the
   * required permissions.
   * Returns `GraphqlError::NotFound` if the CCTV with the given `id` does not exist.
   * Returns `GraphqlError::ServerError` if there is an issue with deleting the CCTV in the
   * database.
   */
  deleteCctv: Scalars['Boolean']['output'];
  /**
   * Deletes a role.
   *
   * Deletes the role with the given `id`.
   *
   * # Errors
   *
   * Returns `GraphqlError::NotFound` if the role with the given `id` does not exist.
   * Returns `GraphqlError::Unauthorized` if the user is not authenticated or does not have the
   * required permissions.
   * Returns `GraphqlError::InUse` if the role is in use by one or more users.
   * Returns `GraphqlError::ServerError` if there is an issue with deleting the role in the
   * database.
   */
  deleteRole: Scalars['Boolean']['output'];
  /**
   * Deletes a user.
   *
   * If the user is authenticated and has the required permissions,
   * the user and their data are deleted from the database.
   *
   * # Errors
   *
   * Returns `GraphqlError::NotFound` if the user with the given `id` does not exist.
   * Returns `GraphqlError::Unauthorized` if the user is not authenticated or does not have the
   * required permissions.
   * Returns `GraphqlError::ServerError` if there is an issue with deleting the user or their data
   * in the database.
   */
  deleteUser: Scalars['Boolean']['output'];
  /**
   * Updates a CCTV.
   *
   * Requires the `CctvWrite` permission.
   *
   * # Errors
   *
   * Returns `GraphqlError::Unauthorized` if the user is not authenticated or does not have the
   * required permissions.
   * Returns `GraphqlError::NotFound` if the CCTV with the given `id` does not exist.
   * Returns `GraphqlError::ServerError` if there is an issue with updating the CCTV in the
   * database.
   */
  updateCctv: Cctv;
  /**
   * Updates a role.
   *
   * This function requires the `RoleWrite` permission.
   */
  updateRole: Scalars['Boolean']['output'];
  /**
   * Updates the user's information.
   *
   * If the user is authenticated and has the required permissions,
   * the user's information is updated in the database.
   */
  updateUser: Scalars['Boolean']['output'];
};


/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type MutationAddCctvArgs = {
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  rtsp: Scalars['String']['input'];
};


/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type MutationChangeUserAvatarArgs = {
  avatar: Scalars['Upload']['input'];
};


/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type MutationChangeUserEmailArgs = {
  email: Scalars['String']['input'];
};


/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type MutationChangeUserNameArgs = {
  name: Scalars['String']['input'];
};


/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type MutationChangeUserPasswordArgs = {
  oldPassword: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type MutationCreateRoleArgs = {
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  permissions: Array<Permission>;
};


/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type MutationCreateUserArgs = {
  email: Scalars['String']['input'];
  hidden?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  roleId: Scalars['Id']['input'];
};


/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type MutationDeleteCctvArgs = {
  id: Scalars['Id']['input'];
};


/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type MutationDeleteRoleArgs = {
  id: Scalars['Id']['input'];
};


/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type MutationDeleteUserArgs = {
  id: Scalars['Id']['input'];
};


/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type MutationUpdateCctvArgs = {
  description?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['Id']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  rtsp?: InputMaybe<Scalars['String']['input']>;
};


/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type MutationUpdateRoleArgs = {
  description?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['Id']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  permissions?: InputMaybe<Array<Permission>>;
};


/**
 * The root mutation type for the GraphQL API.
 *
 * This contains the top-level mutations that can be performed on the API.
 */
export type MutationUpdateUserArgs = {
  email?: InputMaybe<Scalars['String']['input']>;
  hidden?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Id']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  roleId?: InputMaybe<Scalars['Id']['input']>;
};

/**
 * Represents the different permissions available in the system.
 *
 * Each variant corresponds to a specific permission that can be assigned to a role.
 * Permissions are used to control access to various resources and actions within the system.
 */
export enum Permission {
  Analytics = 'ANALYTICS',
  CctvRead = 'CCTV_READ',
  CctvWrite = 'CCTV_WRITE',
  Dashboard = 'DASHBOARD',
  RoleRead = 'ROLE_READ',
  RoleWrite = 'ROLE_WRITE',
  System = 'SYSTEM',
  UserRead = 'USER_READ',
  UserWrite = 'USER_WRITE'
}

export type Query = {
  __typename?: 'Query';
  /**
   * Returns all CCTV in the system.
   *
   * Requires the `cctv:read` permission.
   */
  cctvs: Array<Cctv>;
  /**
   * Returns statistics for the dashboard page.
   *
   * Requires the `dashboard` permission.
   *
   * The returned struct contains the number of detections for each
   * category in the current month, as well as the percentage growth
   * from the last month. If a category had no detections last month,
   * but has detections this month, the growth is reported as 100%.
   * If a category had detections last month but has none this month,
   * the growth is reported as -100%. If both months have no detections,
   * the growth is reported as 0%.
   */
  dashboardStats: DashboardStats;
  /**
   * Returns a paginated list of detection dates for the dashboard page.
   *
   * This function will return a list of dates for detections in the database,
   * starting from the given `offset` and limited to `limit` number of items.
   *
   * Requires the `dashboard` permission.
   *
   * # Errors
   *
   * If the user is not authenticated, an error is returned.
   * If the user does not have the `dashboard` permission, an error is returned.
   * If there is an error when querying the database, an error is returned.
   */
  dashboardStatsChart: Array<Scalars['DateTime']['output']>;
  /**
   * Returns a paginated list of detections for the analytics page.
   *
   * This function will return a list of detections in the database,
   * starting from the given `offset` and limited to `limit` number of items.
   *
   * Requires the `analytics` permission.
   *
   * # Errors
   *
   * If the user is not authenticated, an error is returned.
   * If the user does not have the `analytics` permission, an error is returned.
   * If there is an error when querying the database, an error is returned.
   */
  detectionPagination: Array<Detection>;
  /**
   * Returns the currently authenticated user.
   *
   * If the user is not authenticated, an error is returned.
   */
  me: User;
  /**
   * Returns all permissions in the system.
   *
   * Requires the `role:read` permission.
   */
  permissions: Array<Permission>;
  /**
   * Returns all roles in the system.
   *
   * Requires the `role:read` permission.
   */
  roles: Array<Role>;
  /**
   * Returns information about the system the API is running on.
   *
   * # Guards
   *
   * * `system`
   *
   * # Errors
   *
   * If the user is not authenticated, an error is returned.
   * If the user does not have the `system` permission, an error is returned.
   */
  system: System;
  /**
   * Returns all users in the system, hidden or not.
   *
   * Requires the `user:read` permission.
   */
  users: Array<User>;
};


export type QueryDashboardStatsChartArgs = {
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
};


export type QueryDetectionPaginationArgs = {
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
};

export type Role = {
  __typename?: 'Role';
  /**
   * Returns the description of the role.
   *
   * The description of the role is a longer string that describes the role.
   * It is used in the user interface to provide more information about the role.
   */
  description?: Maybe<Scalars['String']['output']>;
  /**
   * Returns the ID of the role.
   *
   * The ID of the role is a unique identifier for the role.
   * It is used to identify the role in the database and in the system.
   */
  id: Scalars['Id']['output'];
  /**
   * Returns the name of the role.
   *
   * The name of the role is a short string that identifies it.
   * It is used in the user interface to refer to the role.
   */
  name: Scalars['String']['output'];
  /**
   * Returns the permissions of the role.
   *
   * The permissions of the role are a list of strings that represent the permissions
   * that the role has.
   */
  permissions: Array<Permission>;
};

/** A GraphQL subscription for the entire API. */
export type Subscription = {
  __typename?: 'Subscription';
  /**
   * Subscribes to viswork detections.
   *
   * This asynchronous function establishes a subscription to receive
   * detection updates from viswork workers. It retrieves the database
   * context and initializes a `DetectionRepository` to watch for new
   * detection inserts. If successful, it returns a `DetectionSubscription`
   * containing the stream of detection inserts. If there is an error
   * accessing the database or watching for inserts, it returns a
   * `DetectionSubscription::None`.
   */
  detections: Detection;
  /**
   * Returns a GraphQL subscription stream that emits a `true` value every 5 seconds,
   * incrementing a counter by the given `step` each time.
   *
   * The subscription will terminate after `step` iterations.
   */
  healthCheck: Scalars['Boolean']['output'];
};


/** A GraphQL subscription for the entire API. */
export type SubscriptionHealthCheckArgs = {
  step: Scalars['Int']['input'];
};

/**
 * Information about the system the API is running on.
 *
 * This struct contains the name and version of the OS, the name of the
 * CPU, the total and used memory and disk space.
 */
export type System = {
  __typename?: 'System';
  cpu: Scalars['String']['output'];
  diskTotal: Scalars['Int']['output'];
  diskUsed: Scalars['Int']['output'];
  gpus: Array<Scalars['String']['output']>;
  memoryTotal: Scalars['Int']['output'];
  memoryUsed: Scalars['Int']['output'];
  os: Scalars['String']['output'];
  version: Scalars['String']['output'];
};

export type User = {
  __typename?: 'User';
  /**
   * Returns the user data associated with the user.
   *
   * If the user has no user data, an error is returned.
   *
   * Requires the `myrts` feature.
   */
  data: UserData;
  /** Returns the email of the user. */
  email: Scalars['String']['output'];
  /** Returns whether the user is hidden. */
  hidden: Scalars['Boolean']['output'];
  /** Returns the ID of the user. */
  id: Scalars['Id']['output'];
};

export type UserData = {
  __typename?: 'UserData';
  /**
   * Returns the avatar ID of the user data.
   *
   * If the user data has no avatar, `None` is returned.
   */
  avatarId?: Maybe<Scalars['Id']['output']>;
  /**
   * Returns the name of the user data.
   *
   * If the user data has no name, `None` is returned.
   */
  name?: Maybe<Scalars['String']['output']>;
  /**
   * Returns the role of the user data.
   *
   * If the user data has no role, a shadow role is returned.
   * If the user data has a role but it is not found in the database,
   * an error is returned.
   */
  role: Role;
};

export type DashboardStatsQueryVariables = Exact<{ [key: string]: never; }>;


export type DashboardStatsQuery = { __typename?: 'Query', dashboardStats: { __typename?: 'DashboardStats', carThisMonth: number, carGrowth: number, motorcycleThisMonth: number, motorcycleGrowth: number, personThisMonth: number, personGrowth: number, violationThisMonth: number, violationGrowth: number } };

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export type MeQuery = { __typename?: 'Query', me: { __typename?: 'User', id: any, email: string, hidden: boolean, data: { __typename?: 'UserData', avatarId?: any | null, name?: string | null, role: { __typename?: 'Role', id: any, name: string, permissions: Array<Permission> } } } };


export const DashboardStatsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DashboardStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dashboardStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"carThisMonth"}},{"kind":"Field","name":{"kind":"Name","value":"carGrowth"}},{"kind":"Field","name":{"kind":"Name","value":"motorcycleThisMonth"}},{"kind":"Field","name":{"kind":"Name","value":"motorcycleGrowth"}},{"kind":"Field","name":{"kind":"Name","value":"personThisMonth"}},{"kind":"Field","name":{"kind":"Name","value":"personGrowth"}},{"kind":"Field","name":{"kind":"Name","value":"violationThisMonth"}},{"kind":"Field","name":{"kind":"Name","value":"violationGrowth"}}]}}]}}]} as unknown as DocumentNode<DashboardStatsQuery, DashboardStatsQueryVariables>;
export const MeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Me"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"me"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"hidden"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"avatarId"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"permissions"}}]}}]}}]}}]}}]} as unknown as DocumentNode<MeQuery, MeQueryVariables>;