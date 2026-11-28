import { getErrorMessage, isApiError } from './api/index.js';
import { api, session } from './api/client.js';

const product = await api.products.getProduct({ params: { id: 1 } });
console.log(`Product #${product.id}: ${product.title} · $${product.price}`);

const page = await api.products.listProducts.raw({ query: { limit: 3, skip: 0 } });
console.log(`First ${page.data.products.length} of ${page.data.total} products (${page.durationMs} ms, ${page.attempts} attempt)`);

// A documented error: errorOf() types its body, getErrorMessage() gives the configured text.
try {
  await api.products.getProduct({ params: { id: 0 } });
} catch (error) {
  const notFound = api.products.getProduct.errorOf(error);
  console.log(`Typed ${notFound?.status}: ${notFound?.data.message} · "${getErrorMessage(error)}"`);
}

try {
  await api.auth.login({ body: { username: 'emilys', password: 'wrong' } });
} catch (error) {
  if (isApiError(error)) console.log(`Login failed: ${error.status} · "${error.userMessage}"`);
}

const user = await api.auth.login({ body: { username: 'emilys', password: 'emilyspass', expiresInMins: 30 } });
session.set(user.accessToken);
const me = await api.auth.getCurrentUser();
console.log(`Signed in as ${me.email}`);

// A fallback resolves instead of throwing, flagged as such.
const offline = await api.products.getProduct.raw({
  params: { id: 0 },
  fallback: () => ({ ...product, title: 'Cached product' }),
});
console.log(`Fallback: ${offline.data.title} (fromFallback: ${offline.fromFallback})`);
