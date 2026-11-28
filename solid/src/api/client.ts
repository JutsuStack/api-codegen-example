// Created once by @jutsustack/api-codegen, then edited: this file is yours.
import ky from 'ky';
import { createApi } from './api';
import { createClient, encodeBody } from './runtime';
import type { Transport } from './runtime';

let token: string | null = null;

/** In-memory session for the example; a real app would store it securely. */
export const session = {
  set(value: string | null) {
    token = value;
  },
};

// Your own transport: send the request with any library and return its response as is.
// Resolve for every status (the client turns non-2xx into ApiError). ky could also be passed
// directly as `http`; this shows the custom route.
const transport: Transport = async (request) => {
  const headers = { ...request.headers };
  const body = encodeBody(request.body, request.contentType, headers) as BodyInit | undefined;
  const response = await ky(request.url, {
    method: request.method,
    headers,
    body,
    signal: request.signal,
    throwHttpErrors: false, // the client decides what is an error
    retry: 0, // and retries
    timeout: false, // and times out
  });
  return { status: response.status, headers: response.headers, data: await response.text() };
};

export const client = createClient({
  baseURL: 'https://dummyjson.com',
  transport,
  getToken: () => token,
  timeoutMs: 15_000,
});

export const api = createApi(client);
