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

/**
 * Represents the time span for analytics data aggregation.
 *
 * This enum is used to specify the granularity of the data, which can be
 * Daily, Weekly, Monthly, or Yearly.
 */
export enum AnalyticsSpan {
  Daily = 'DAILY',
  Monthly = 'MONTHLY',
  Weekly = 'WEEKLY',
  Yearly = 'YEARLY'
}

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
 * Represents data for the crowd chart in the analytics page.
 *
 * This struct contains the date and the number of detections for each gender
 * on that date.
 *
 * - `date`: The date the data is for.
 * - `unknown`, `male`, and `female`: The number of detections for each gender
 * on that date.
 */
export type CrowdChartData = {
  __typename?: 'CrowdChartData';
  date: Scalars['DateTime']['output'];
  female: Scalars['Int']['output'];
  male: Scalars['Int']['output'];
  unknown: Scalars['Int']['output'];
};

/**
 * Represents data for the chart in the dashboard page.
 *
 * This struct contains the date and the number of detections for that date.
 *
 * - `date`: The date the data is for.
 * - `value`: The number of detections on that date.
 */
export type DashboardChartData = {
  __typename?: 'DashboardChartData';
  date: Scalars['DateTime']['output'];
  value: Scalars['Int']['output'];
};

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
  updateCctv: Scalars['Boolean']['output'];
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
   * Returns a list of crowd chart data for the given span.
   *
   * This function returns a list of crowd chart data in the given span.
   * The span is specified by the `start_date` and `end_date` arguments.
   * The results can be paginated by providing an optional `limit` and `offset`.
   *
   * Requires the `Analytics` permission.
   *
   * # Errors
   *
   * * `GraphqlError::Context` if the database context is missing
   * * `ModelError` if there is an error when querying the database
   */
  crowdChart: Array<CrowdChartData>;
  /**
   * Returns data for the chart in the dashboard page.
   *
   * This function returns a list of `DashboardChartData` objects, which
   * contain the date and the number of detections for that date.
   *
   * Requires the `dashboard` permission.
   *
   * # Errors
   *
   * If the user is not authenticated, an error is returned.
   * If the user does not have the `dashboard` permission, an error is returned.
   * If there is an error when querying the database, an error is returned.
   */
  dashboardChart: Array<DashboardChartData>;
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
   * Returns a list of detections for the given span.
   *
   * This function returns a list of detections in the given span.
   * The span is specified by the `start_date` and `end_date` arguments.
   * The results can be paginated by providing an optional `limit` and `offset`.
   *
   * Requires the `Analytics` permission.
   *
   * # Errors
   *
   * * `GraphqlError::Context` if the database context is missing
   * * `ModelError` if there is an error when querying the database
   */
  detections: Array<Detection>;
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
   * Returns the total number of detections for the given span.
   *
   * This function returns the total number of detections in the given span.
   * The span is specified by the `start_date` and `end_date` arguments.
   *
   * Requires the `Analytics` permission.
   *
   * # Errors
   *
   * * `GraphqlError::Context` if the database context is missing
   * * `ModelError` if there is an error when querying the database
   */
  totalDetections: Scalars['Int']['output'];
  /**
   * Returns all users in the system, hidden or not.
   *
   * Requires the `user:read` permission.
   */
  users: Array<User>;
  /**
   * Returns the number of detections for each vehicle type for each date in
   * the given time span.
   *
   * Requires the `analytics` permission.
   *
   * The returned struct contains the date and the number of detections of each
   * vehicle type for that date.
   */
  vehicleChart: Array<VehicleChartData>;
};


export type QueryCrowdChartArgs = {
  cctvId?: InputMaybe<Scalars['Id']['input']>;
  span: AnalyticsSpan;
};


export type QueryDetectionsArgs = {
  classes: Array<Scalars['String']['input']>;
  endDate: Scalars['DateTime']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  startDate: Scalars['DateTime']['input'];
};


export type QueryTotalDetectionsArgs = {
  classes: Array<Scalars['String']['input']>;
  endDate: Scalars['DateTime']['input'];
  startDate: Scalars['DateTime']['input'];
};


export type QueryVehicleChartArgs = {
  cctvId?: InputMaybe<Scalars['Id']['input']>;
  span: AnalyticsSpan;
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

/**
 * Represents data for the vehicle chart in the analytics page.
 *
 * This struct contains the date and the number of detections for each type of vehicle
 * on that date.
 *
 * - `date`: The date the data is for.
 * - `cars`, `motorcycles`, `buses`, `trucks`, and `bikes`: The number of detections for
 * each type of vehicle on that date.
 */
export type VehicleChartData = {
  __typename?: 'VehicleChartData';
  bikes: Scalars['Int']['output'];
  buses: Scalars['Int']['output'];
  cars: Scalars['Int']['output'];
  date: Scalars['DateTime']['output'];
  motorcycles: Scalars['Int']['output'];
  trucks: Scalars['Int']['output'];
};

export type VehicleAnalyticsQueryVariables = Exact<{
  span: AnalyticsSpan;
  cctvId: Scalars['Id']['input'];
}>;


export type VehicleAnalyticsQuery = { __typename?: 'Query', vehicleChart: Array<{ __typename?: 'VehicleChartData', date: any, cars: number, motorcycles: number, buses: number, trucks: number, bikes: number }> };

export type CrowdAnalyticsQueryVariables = Exact<{
  span: AnalyticsSpan;
  cctvId: Scalars['Id']['input'];
}>;


export type CrowdAnalyticsQuery = { __typename?: 'Query', crowdChart: Array<{ __typename?: 'CrowdChartData', date: any, unknown: number, male: number, female: number }> };

export type TotalDetectionsQueryVariables = Exact<{
  classes: Array<Scalars['String']['input']> | Scalars['String']['input'];
  startDate: Scalars['DateTime']['input'];
  endDate: Scalars['DateTime']['input'];
}>;


export type TotalDetectionsQuery = { __typename?: 'Query', totalDetections: number };

export type DetectionsQueryVariables = Exact<{
  classes: Array<Scalars['String']['input']> | Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  startDate: Scalars['DateTime']['input'];
  endDate: Scalars['DateTime']['input'];
}>;


export type DetectionsQuery = { __typename?: 'Query', detections: Array<{ __typename?: 'Detection', id: any, class: string, timestamp: any, cctv?: { __typename?: 'Cctv', name: string } | null }> };

export type CctvIdNamesQueryVariables = Exact<{ [key: string]: never; }>;


export type CctvIdNamesQuery = { __typename?: 'Query', cctvs: Array<{ __typename?: 'Cctv', id: any, name: string }> };

export type AllCctvsQueryVariables = Exact<{ [key: string]: never; }>;


export type AllCctvsQuery = { __typename?: 'Query', cctvs: Array<{ __typename?: 'Cctv', id: any, name: string, description?: string | null, rtsp: string, status: CctvStatus }> };

export type AddCctvMutationVariables = Exact<{
  name: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  rtsp: Scalars['String']['input'];
}>;


export type AddCctvMutation = { __typename?: 'Mutation', addCctv: { __typename?: 'Cctv', id: any, name: string, description?: string | null, rtsp: string, status: CctvStatus } };

export type DeleteCctvMutationVariables = Exact<{
  id: Scalars['Id']['input'];
}>;


export type DeleteCctvMutation = { __typename?: 'Mutation', deleteCctv: boolean };

export type UpdateCctvMutationVariables = Exact<{
  id: Scalars['Id']['input'];
  name: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  rtsp: Scalars['String']['input'];
}>;


export type UpdateCctvMutation = { __typename?: 'Mutation', updateCctv: boolean };

export type DashboardStatsQueryVariables = Exact<{ [key: string]: never; }>;


export type DashboardStatsQuery = { __typename?: 'Query', dashboardStats: { __typename?: 'DashboardStats', carThisMonth: number, carGrowth: number, motorcycleThisMonth: number, motorcycleGrowth: number, personThisMonth: number, personGrowth: number, violationThisMonth: number, violationGrowth: number } };

export type DashboardChartQueryVariables = Exact<{ [key: string]: never; }>;


export type DashboardChartQuery = { __typename?: 'Query', dashboardChart: Array<{ __typename?: 'DashboardChartData', date: any, value: number }> };

export type DetectionStreamsSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type DetectionStreamsSubscription = { __typename?: 'Subscription', detections: { __typename?: 'Detection', id: any, class: string, timestamp: any, cctvId: any, cctv?: { __typename?: 'Cctv', name: string } | null } };

export type AllRolesQueryVariables = Exact<{ [key: string]: never; }>;


export type AllRolesQuery = { __typename?: 'Query', roles: Array<{ __typename?: 'Role', id: any, name: string, description?: string | null, permissions: Array<Permission> }> };

export type AddRoleMutationVariables = Exact<{
  name: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  permissions: Array<Permission> | Permission;
}>;


export type AddRoleMutation = { __typename?: 'Mutation', createRole: { __typename?: 'Role', id: any, name: string, description?: string | null, permissions: Array<Permission> } };

export type DeleteRoleMutationVariables = Exact<{
  id: Scalars['Id']['input'];
}>;


export type DeleteRoleMutation = { __typename?: 'Mutation', deleteRole: boolean };

export type UpdateRoleMutationVariables = Exact<{
  id: Scalars['Id']['input'];
  name: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  permissions: Array<Permission> | Permission;
}>;


export type UpdateRoleMutation = { __typename?: 'Mutation', updateRole: boolean };

export type SystemQueryVariables = Exact<{ [key: string]: never; }>;


export type SystemQuery = { __typename?: 'Query', system: { __typename?: 'System', cpu: string, gpus: Array<string>, diskTotal: number, diskUsed: number, memoryTotal: number, memoryUsed: number, os: string, version: string } };

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export type MeQuery = { __typename?: 'Query', me: { __typename?: 'User', id: any, email: string, hidden: boolean, data: { __typename?: 'UserData', avatarId?: any | null, name?: string | null, role: { __typename?: 'Role', id: any, name: string, permissions: Array<Permission> } } } };

export type AllUsersQueryVariables = Exact<{ [key: string]: never; }>;


export type AllUsersQuery = { __typename?: 'Query', users: Array<{ __typename?: 'User', id: any, email: string, hidden: boolean, data: { __typename?: 'UserData', name?: string | null, avatarId?: any | null, role: { __typename?: 'Role', id: any, name: string } } }> };

export type AddUserMutationVariables = Exact<{
  email: Scalars['String']['input'];
  name: Scalars['String']['input'];
  roleId: Scalars['Id']['input'];
  hidden?: InputMaybe<Scalars['Boolean']['input']>;
}>;


export type AddUserMutation = { __typename?: 'Mutation', createUser: { __typename?: 'User', id: any, email: string, hidden: boolean, data: { __typename?: 'UserData', name?: string | null, avatarId?: any | null, role: { __typename?: 'Role', id: any, name: string } } } };

export type DeleteUserMutationVariables = Exact<{
  id: Scalars['Id']['input'];
}>;


export type DeleteUserMutation = { __typename?: 'Mutation', deleteUser: boolean };

export type UpdateUserMutationVariables = Exact<{
  id: Scalars['Id']['input'];
  email?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  roleId?: InputMaybe<Scalars['Id']['input']>;
  hidden?: InputMaybe<Scalars['Boolean']['input']>;
}>;


export type UpdateUserMutation = { __typename?: 'Mutation', updateUser: boolean };

export type ChangeUserAvatarMutationVariables = Exact<{
  file: Scalars['Upload']['input'];
}>;


export type ChangeUserAvatarMutation = { __typename?: 'Mutation', changeUserAvatar: boolean };

export type ChangeUserEmailMutationVariables = Exact<{
  email: Scalars['String']['input'];
}>;


export type ChangeUserEmailMutation = { __typename?: 'Mutation', changeUserEmail: boolean };

export type ChangeUserNameMutationVariables = Exact<{
  name: Scalars['String']['input'];
}>;


export type ChangeUserNameMutation = { __typename?: 'Mutation', changeUserName: boolean };

export type ChangeUserPasswordMutationVariables = Exact<{
  password: Scalars['String']['input'];
  newPassword: Scalars['String']['input'];
}>;


export type ChangeUserPasswordMutation = { __typename?: 'Mutation', changeUserPassword: boolean };


export const VehicleAnalyticsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"VehicleAnalytics"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"span"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"AnalyticsSpan"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"cctvId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Id"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"vehicleChart"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"span"},"value":{"kind":"Variable","name":{"kind":"Name","value":"span"}}},{"kind":"Argument","name":{"kind":"Name","value":"cctvId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"cctvId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"cars"}},{"kind":"Field","name":{"kind":"Name","value":"motorcycles"}},{"kind":"Field","name":{"kind":"Name","value":"buses"}},{"kind":"Field","name":{"kind":"Name","value":"trucks"}},{"kind":"Field","name":{"kind":"Name","value":"bikes"}}]}}]}}]} as unknown as DocumentNode<VehicleAnalyticsQuery, VehicleAnalyticsQueryVariables>;
export const CrowdAnalyticsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CrowdAnalytics"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"span"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"AnalyticsSpan"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"cctvId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Id"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"crowdChart"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"span"},"value":{"kind":"Variable","name":{"kind":"Name","value":"span"}}},{"kind":"Argument","name":{"kind":"Name","value":"cctvId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"cctvId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"unknown"}},{"kind":"Field","name":{"kind":"Name","value":"male"}},{"kind":"Field","name":{"kind":"Name","value":"female"}}]}}]}}]} as unknown as DocumentNode<CrowdAnalyticsQuery, CrowdAnalyticsQueryVariables>;
export const TotalDetectionsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TotalDetections"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"classes"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"startDate"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"DateTime"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"endDate"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"DateTime"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalDetections"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"classes"},"value":{"kind":"Variable","name":{"kind":"Name","value":"classes"}}},{"kind":"Argument","name":{"kind":"Name","value":"startDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"startDate"}}},{"kind":"Argument","name":{"kind":"Name","value":"endDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"endDate"}}}]}]}}]} as unknown as DocumentNode<TotalDetectionsQuery, TotalDetectionsQueryVariables>;
export const DetectionsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Detections"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"classes"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"startDate"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"DateTime"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"endDate"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"DateTime"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"detections"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"classes"},"value":{"kind":"Variable","name":{"kind":"Name","value":"classes"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"startDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"startDate"}}},{"kind":"Argument","name":{"kind":"Name","value":"endDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"endDate"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"class"}},{"kind":"Field","name":{"kind":"Name","value":"timestamp"}},{"kind":"Field","name":{"kind":"Name","value":"cctv"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]} as unknown as DocumentNode<DetectionsQuery, DetectionsQueryVariables>;
export const CctvIdNamesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CctvIdNames"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cctvs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]} as unknown as DocumentNode<CctvIdNamesQuery, CctvIdNamesQueryVariables>;
export const AllCctvsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AllCctvs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cctvs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"rtsp"}},{"kind":"Field","name":{"kind":"Name","value":"status"}}]}}]}}]} as unknown as DocumentNode<AllCctvsQuery, AllCctvsQueryVariables>;
export const AddCctvDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AddCctv"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"description"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"rtsp"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"addCctv"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}},{"kind":"Argument","name":{"kind":"Name","value":"description"},"value":{"kind":"Variable","name":{"kind":"Name","value":"description"}}},{"kind":"Argument","name":{"kind":"Name","value":"rtsp"},"value":{"kind":"Variable","name":{"kind":"Name","value":"rtsp"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"rtsp"}},{"kind":"Field","name":{"kind":"Name","value":"status"}}]}}]}}]} as unknown as DocumentNode<AddCctvMutation, AddCctvMutationVariables>;
export const DeleteCctvDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteCctv"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Id"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteCctv"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}]}}]} as unknown as DocumentNode<DeleteCctvMutation, DeleteCctvMutationVariables>;
export const UpdateCctvDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateCctv"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Id"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"description"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"rtsp"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateCctv"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}},{"kind":"Argument","name":{"kind":"Name","value":"description"},"value":{"kind":"Variable","name":{"kind":"Name","value":"description"}}},{"kind":"Argument","name":{"kind":"Name","value":"rtsp"},"value":{"kind":"Variable","name":{"kind":"Name","value":"rtsp"}}}]}]}}]} as unknown as DocumentNode<UpdateCctvMutation, UpdateCctvMutationVariables>;
export const DashboardStatsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DashboardStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dashboardStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"carThisMonth"}},{"kind":"Field","name":{"kind":"Name","value":"carGrowth"}},{"kind":"Field","name":{"kind":"Name","value":"motorcycleThisMonth"}},{"kind":"Field","name":{"kind":"Name","value":"motorcycleGrowth"}},{"kind":"Field","name":{"kind":"Name","value":"personThisMonth"}},{"kind":"Field","name":{"kind":"Name","value":"personGrowth"}},{"kind":"Field","name":{"kind":"Name","value":"violationThisMonth"}},{"kind":"Field","name":{"kind":"Name","value":"violationGrowth"}}]}}]}}]} as unknown as DocumentNode<DashboardStatsQuery, DashboardStatsQueryVariables>;
export const DashboardChartDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DashboardChart"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dashboardChart"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]}}]} as unknown as DocumentNode<DashboardChartQuery, DashboardChartQueryVariables>;
export const DetectionStreamsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"DetectionStreams"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"detections"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"class"}},{"kind":"Field","name":{"kind":"Name","value":"timestamp"}},{"kind":"Field","name":{"kind":"Name","value":"cctvId"}},{"kind":"Field","name":{"kind":"Name","value":"cctv"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]} as unknown as DocumentNode<DetectionStreamsSubscription, DetectionStreamsSubscriptionVariables>;
export const AllRolesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AllRoles"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"roles"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"permissions"}}]}}]}}]} as unknown as DocumentNode<AllRolesQuery, AllRolesQueryVariables>;
export const AddRoleDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AddRole"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"description"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"permissions"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Permission"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createRole"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}},{"kind":"Argument","name":{"kind":"Name","value":"description"},"value":{"kind":"Variable","name":{"kind":"Name","value":"description"}}},{"kind":"Argument","name":{"kind":"Name","value":"permissions"},"value":{"kind":"Variable","name":{"kind":"Name","value":"permissions"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"permissions"}}]}}]}}]} as unknown as DocumentNode<AddRoleMutation, AddRoleMutationVariables>;
export const DeleteRoleDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteRole"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Id"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteRole"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}]}}]} as unknown as DocumentNode<DeleteRoleMutation, DeleteRoleMutationVariables>;
export const UpdateRoleDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateRole"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Id"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"description"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"permissions"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Permission"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateRole"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}},{"kind":"Argument","name":{"kind":"Name","value":"description"},"value":{"kind":"Variable","name":{"kind":"Name","value":"description"}}},{"kind":"Argument","name":{"kind":"Name","value":"permissions"},"value":{"kind":"Variable","name":{"kind":"Name","value":"permissions"}}}]}]}}]} as unknown as DocumentNode<UpdateRoleMutation, UpdateRoleMutationVariables>;
export const SystemDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"System"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"system"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cpu"}},{"kind":"Field","name":{"kind":"Name","value":"gpus"}},{"kind":"Field","name":{"kind":"Name","value":"diskTotal"}},{"kind":"Field","name":{"kind":"Name","value":"diskUsed"}},{"kind":"Field","name":{"kind":"Name","value":"memoryTotal"}},{"kind":"Field","name":{"kind":"Name","value":"memoryUsed"}},{"kind":"Field","name":{"kind":"Name","value":"os"}},{"kind":"Field","name":{"kind":"Name","value":"version"}}]}}]}}]} as unknown as DocumentNode<SystemQuery, SystemQueryVariables>;
export const MeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Me"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"me"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"hidden"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"avatarId"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"permissions"}}]}}]}}]}}]}}]} as unknown as DocumentNode<MeQuery, MeQueryVariables>;
export const AllUsersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AllUsers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"users"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"hidden"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"avatarId"}},{"kind":"Field","name":{"kind":"Name","value":"role"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]} as unknown as DocumentNode<AllUsersQuery, AllUsersQueryVariables>;
export const AddUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AddUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"roleId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Id"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"hidden"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}},{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}},{"kind":"Argument","name":{"kind":"Name","value":"roleId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"roleId"}}},{"kind":"Argument","name":{"kind":"Name","value":"hidden"},"value":{"kind":"Variable","name":{"kind":"Name","value":"hidden"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"hidden"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"avatarId"}},{"kind":"Field","name":{"kind":"Name","value":"role"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]} as unknown as DocumentNode<AddUserMutation, AddUserMutationVariables>;
export const DeleteUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Id"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}]}}]} as unknown as DocumentNode<DeleteUserMutation, DeleteUserMutationVariables>;
export const UpdateUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Id"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"roleId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Id"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"hidden"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}},{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}},{"kind":"Argument","name":{"kind":"Name","value":"roleId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"roleId"}}},{"kind":"Argument","name":{"kind":"Name","value":"hidden"},"value":{"kind":"Variable","name":{"kind":"Name","value":"hidden"}}}]}]}}]} as unknown as DocumentNode<UpdateUserMutation, UpdateUserMutationVariables>;
export const ChangeUserAvatarDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"changeUserAvatar"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"file"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Upload"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"changeUserAvatar"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"avatar"},"value":{"kind":"Variable","name":{"kind":"Name","value":"file"}}}]}]}}]} as unknown as DocumentNode<ChangeUserAvatarMutation, ChangeUserAvatarMutationVariables>;
export const ChangeUserEmailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"changeUserEmail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"changeUserEmail"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}}]}]}}]} as unknown as DocumentNode<ChangeUserEmailMutation, ChangeUserEmailMutationVariables>;
export const ChangeUserNameDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"changeUserName"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"changeUserName"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}}]}]}}]} as unknown as DocumentNode<ChangeUserNameMutation, ChangeUserNameMutationVariables>;
export const ChangeUserPasswordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"changeUserPassword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"password"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"newPassword"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"changeUserPassword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"oldPassword"},"value":{"kind":"Variable","name":{"kind":"Name","value":"password"}}},{"kind":"Argument","name":{"kind":"Name","value":"password"},"value":{"kind":"Variable","name":{"kind":"Name","value":"newPassword"}}}]}]}}]} as unknown as DocumentNode<ChangeUserPasswordMutation, ChangeUserPasswordMutationVariables>;