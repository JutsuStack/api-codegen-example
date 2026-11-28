// Created once by @jutsustack/api-codegen, then edited: this file is yours.
import axios from 'axios';
import { createApi } from './api';
import { createClient } from './runtime';

let token: string | null = null;

/** In-memory session for the example; a real app would store it securely. */
export const session = {
  set(value: string | null) {
    token = value;
  },
};

// Your own axios instance: its interceptors keep working.
const http = axios.create({ headers: { 'x-client': 'api-codegen-vue-example' } });
http.interceptors.request.use((config) => {
  config.headers.set('x-sent-at', new Date().toISOString());
  return config;
});

export const client = createClient({
  baseURL: 'https://dummyjson.com',
  http,
  getToken: () => token,
  timeoutMs: 15_000,
});

export const api = createApi(client);
