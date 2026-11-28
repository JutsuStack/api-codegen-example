import { cacheLife, cacheTag } from 'next/cache';
import { api } from '@/lib/api/client';

/** A generated endpoint inside a `'use cache'` function (Cache Components). */
export async function getProducts(limit: number) {
  'use cache';
  cacheLife('minutes');
  cacheTag('products');
  return api.products.listProducts({ query: { limit, skip: 0 } });
}
