// Created once by @jutsustack/api-codegen, then edited: this file is yours.
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { createClient } from './runtime';

let token: string | null = null;

/** In-memory session for the example; a real app would use a service and secure storage. */
export const session = {
  set(value: string | null) {
    token = value;
  },
};

/** Runs in an injection context (see app.config.ts), so it can inject HttpClient. */
export function createAppClient() {
  return createClient({
    baseURL: 'https://dummyjson.com',
    http: inject(HttpClient), // interceptors from provideHttpClient(withInterceptors(...)) apply
    getToken: () => token,
    timeoutMs: 15_000,
  });
}
