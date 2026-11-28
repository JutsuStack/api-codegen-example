// Created once by @jutsustack/api-codegen, then edited: this file is yours.
import { createApi } from './api';
import { createClient } from './runtime';

// Browser-only session for the example. On the server, pass per-request tokens with
// `headers` instead: module state is shared between requests there.
let browserToken: string | null = null;
export const session = {
  set(value: string | null) {
    browserToken = value;
  },
};

// http: fetch is the default (Next.js extends it on the server)
export const client = createClient({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://dummyjson.com',
  getToken: () => (typeof window === 'undefined' ? null : browserToken),
  timeoutMs: 15_000,
});

export const api = createApi(client);
