import type { AxiosInstance, AxiosResponse } from 'axios';
import axios, { AxiosError } from 'axios';

/**
 * Represents a successful response from an API.
 *
 * @property {number} status - HTTP status code of the response.
 * @property {T} data - Response data.
 */
export interface OkResponse<T> {
	status: number;
	data: T;
}

/**
 * Represents an error response from an API.
 *
 * @property {number} status - HTTP status code of the response.
 * @property {string} error - Error message.
 */
export interface ErrorResponse {
	status: number;
	error: string;
}

/**
 * Represents the result of an API call.
 *
 * The type of the result is the union of a successful response (OkResponse) and an error response (ErrorResponse).
 *
 * @typedef {OkResponse<T> | ErrorResponse} ApiResult<T>
 */
export type ApiResult<T> = OkResponse<T> | ErrorResponse;

/**
 * Base class for API services.
 *
 * Provides a standardized way of making API calls using Axios.
 */
export default class BaseApi {
	/**
	 * The Axios instance used by this API service to make HTTP requests.
	 *
	 * The instance is created in the constructor and is configured with the base URL
	 * provided to the constructor.
	 */
	protected cli: AxiosInstance;

	/**
	 * Constructs a new instance of the API service.
	 *
	 * @param {string} url - The base URL of the API.
	 */
	constructor(url: string) {
		const normalizedUrl = url.replace(/\/+$/, '');
		this.cli = axios.create({
			baseURL: normalizedUrl
		});
	}

	/**
	 * Wraps an Axios response promise to standardize the API response format.
	 *
	 * If the response is a successful response (200-299), the response data is returned as an OkResponse.
	 *
	 * If the response is an error response (400-599), the response data is returned as an ErrorResponse.
	 * If the response data is not an ErrorResponse, a generic ErrorResponse is returned.
	 *
	 * If the promise is rejected, a generic ErrorResponse is returned.
	 *
	 * @param {Promise<AxiosResponse>} res - The Axios response promise to wrap.
	 * @returns {Promise<ApiResult<T>>} The wrapped response promise.
	 */
	protected async wrap<T>(res: Promise<AxiosResponse>): Promise<ApiResult<T>> {
		try {
			const r = await res;
			if ('error' in r.data) {
				return r.data as ErrorResponse;
			}
			return r.data as OkResponse<T>;
		} catch (error: unknown) {
			if (error instanceof AxiosError && error.response && error.response.data) {
				if ('status' in error.response.data && 'error' in error.response.data) {
					return error.response.data as ErrorResponse;
				}
			}
			return { status: 500, error: 'Internal Server Error' };
		}
	}

	/**
	 * Sends a GET request to the specified API endpoint and returns the standardized response.
	 *
	 * @param {string} path - The endpoint path to send the GET request to.
	 * @param {Record<string, string>} [headers] - Optional headers to include in the request.
	 * @returns {Promise<ApiResult<T>>} A promise resolving to the standardized API response.
	 */
	protected get<T>(path: string, headers?: Record<string, string>): Promise<ApiResult<T>> {
		return this.wrap<T>(this.cli.get(path, { headers }));
	}

	/**
	 * Sends a POST request to the specified API endpoint with the given body and headers,
	 * and returns the standardized response.
	 *
	 * @param {string} path - The endpoint path to send the POST request to.
	 * @param {D} body - The request body to send with the POST request.
	 * @param {Record<string, string>} [headers] - Optional headers to include in the request.
	 * @returns {Promise<ApiResult<T>>} A promise resolving to the standardized API response.
	 */
	protected post<D, T>(
		path: string,
		body: D,
		headers?: Record<string, string>
	): Promise<ApiResult<T>> {
		return this.wrap<T>(this.cli.post(path, body, { headers }));
	}

	/**
	 * Sends a PATCH request to the specified API endpoint with the given body and headers,
	 * and returns the standardized response.
	 *
	 * @param {string} path - The endpoint path to send the PATCH request to.
	 * @param {D} body - The request body to send with the PATCH request.
	 * @param {Record<string, string>} [headers] - Optional headers to include in the request.
	 * @returns {Promise<ApiResult<T>>} A promise resolving to the standardized API response.
	 */
	protected patch<D, T>(
		path: string,
		body: D,
		headers?: Record<string, string>
	): Promise<ApiResult<T>> {
		return this.wrap<T>(this.cli.patch(path, body, { headers }));
	}

	/**
	 * Sends a DELETE request to the specified API endpoint and returns the standardized response.
	 *
	 * @param {string} path - The endpoint path to send the DELETE request to.
	 * @param {Record<string, string>} [headers] - Optional headers to include in the request.
	 * @returns {Promise<ApiResult<T>>} A promise resolving to the standardized API response.
	 */
	protected delete<T>(path: string, headers?: Record<string, string>): Promise<ApiResult<T>> {
		return this.wrap<T>(this.cli.delete(path, { headers }));
	}
}
