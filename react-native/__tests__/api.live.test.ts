/**
 * Live tests against https://dummyjson.com: the generated API on React Native's fetch.
 */
import { isApiError } from '../src/api';
import { api, session, signIn } from '../src/api/client';

afterEach(() => session.set(null));

test('GET with path params returns the typed product', async () => {
  const product = await api.products.getProduct({ params: { id: 1 } });
  expect(product.id).toBe(1);
  expect(typeof product.title).toBe('string');
});

test('the "Not found" Postman example became a typed 404 ApiError', async () => {
  const error = await api.products.getProduct({ params: { id: 0 } }).catch((e: unknown) => e);
  expect(isApiError(error) && error.kind).toBe('HTTP');
  expect(api.products.getProduct.errorOf(error)).toEqual({ status: 404, data: { message: "Product with id '0' not found" } });
});

test('login: typed 400, then success; the token is sent to /auth/me', async () => {
  const bad = await api.auth.login({ body: { username: 'emilys', password: 'wrong' } }).catch((e: unknown) => e);
  expect(api.auth.login.errorOf(bad)).toEqual({ status: 400, data: { message: 'Invalid credentials' } });

  const user = await signIn('emilys', 'emilyspass');
  const me = await api.auth.getCurrentUser();
  expect(me.id).toBe(user.id);
});

test('raw response, query, and every write method', async () => {
  const raw = await api.products.listProducts.raw({ query: { limit: 3, skip: 3 } });
  expect(raw.status).toBe(200);
  expect(raw.data.products.map((p) => p.id)).toEqual([4, 5, 6]);
  const added = await api.products.addProduct({ body: { title: 'Jutsu Phone', price: 99, category: 'smartphones' }, idempotencyKey: 'example-1' });
  expect(added.title).toBe('Jutsu Phone');
  const patched = await api.products.patchProductPrice({ params: { id: 1 }, body: { price: 5 } });
  expect(patched.price).toBe(5);
  const deleted = await api.products.deleteProduct({ params: { id: 1 } });
  expect(deleted.isDeleted).toBe(true);
});
