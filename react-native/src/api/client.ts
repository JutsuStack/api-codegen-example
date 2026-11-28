// Created once by @jutsustack/api-codegen, then edited: this file is yours.
import { createApi } from './api';
import { createClient } from './runtime';

let token: string | null = null;

/** In-memory session for the example; a real app would use secure storage. */
export const session = {
  set(value: string | null) {
    token = value;
  },
};

// fetch is built into React Native. Pass axios, or a @jutsustack/react-native-fetch client
// (SSL pinning, token refresh), as `http` to switch.
export const client = createClient({
  baseURL: 'https://dummyjson.com',
  getToken: () => token,
  timeoutMs: 15_000,
});

export const api = createApi(client);

/** Logs in with the generated endpoint and keeps the token for later calls. */
export async function signIn(username: string, password: string) {
  const user = await api.auth.login({ body: { username, password, expiresInMins: 30 } });
  session.set(user.accessToken);
  return user;
}
