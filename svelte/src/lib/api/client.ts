// Created once by @jutsustack/api-codegen, then edited: this file is yours.
import { createApi } from './api';
import { createClient } from './runtime';

let token: string | null = null;

/** In-memory session for the example; a real app would store it securely. */
export const session = {
  set(value: string | null) {
    token = value;
  },
};

// http: fetch is the default; pass axios, ky, ... as `http` to switch
export const client = createClient({
  baseURL: 'https://dummyjson.com',
  getToken: () => token,
  timeoutMs: 15_000,
});

export const api = createApi(client);
