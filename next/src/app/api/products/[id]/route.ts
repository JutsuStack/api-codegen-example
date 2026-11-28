import { api } from '@/lib/api/client';

/** Route Handler: proxies one product and forwards the typed 404. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const product = await api.products.getProduct({ params: { id } });
    return Response.json({ id: product.id, title: product.title, price: product.price });
  } catch (error) {
    const failure = api.products.getProduct.errorOf(error);
    if (failure) return Response.json(failure.data, { status: failure.status });
    throw error;
  }
}
