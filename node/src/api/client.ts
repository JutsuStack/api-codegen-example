// Created once by @jutsustack/api-codegen, then edited: this file is yours.
import { createApi } from './api.js';
import { createClient } from './runtime.js';
import type { Middleware } from './runtime.js';

/** Middleware runs around every attempt, whatever the HTTP library. */
const timing: Middleware = async (request, next) => {
  const started = Date.now();
  const response = await next(request);
  console.log(`  ${request.method} ${request.path} → ${response.status} in ${Date.now() - started} ms`);
  return response;
};

let token: string | null = null;
export const session = {
  set(value: string | null) {
    token = value;
  },
};

// http: fetch is the default (Node 18+, Bun, Deno, edge runtimes)
export const client = createClient({
  baseURL: 'https://dummyjson.com',
  getToken: () => token,
  timeoutMs: 15_000,
  retry: true,
  middleware: [timing],
  messages: { 404: 'That product does not exist.' },
});

export const api = createApi(client, {
  endpoints: { 'auth.login': { messages: { 400: 'Wrong username or password.' } } },
});
