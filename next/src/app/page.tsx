import { Suspense } from 'react';
import { api } from '@/lib/api/client';
import { getProducts } from '@/lib/data';
import { ClientPanel } from './client-panel';

/** Cached at build time and revalidated: the endpoint runs in a `'use cache'` function. */
async function ServerProducts() {
  const page = await getProducts(5);
  return (
    <section className="card">
      <h2>Server Component · GET /products?limit=5</h2>
      <ul>
        {page.products.map((p) => (
          <li key={p.id}>
            {p.title} · ${p.price}
          </li>
        ))}
      </ul>
      <p className="muted">{page.total} products in total</p>
    </section>
  );
}

/** Streamed at request time: errorOf() types the documented 404 on the server too. */
async function MissingProduct() {
  const notFound = await api.products.getProduct({ params: { id: 0 } }).then(
    () => undefined,
    (error: unknown) => api.products.getProduct.errorOf(error)
  );
  return (
    <section className="card">
      <h2>Server Component · GET /products/0</h2>
      {notFound && (
        <p className="error">
          {notFound.status}: {notFound.data.message}
        </p>
      )}
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <h1>@jutsustack/api-codegen · Next.js</h1>
      <p className="hint">
        Server Components, a Route Handler (<a href="/api/products/0">/api/products/0</a>) and client hooks,
        generated from postman/dummyjson.postman_collection.json
      </p>
      <Suspense fallback={<p className="muted">Loading products…</p>}>
        <ServerProducts />
      </Suspense>
      <Suspense fallback={<p className="muted">Checking product 0…</p>}>
        <MissingProduct />
      </Suspense>
      <ClientPanel />
    </main>
  );
}
