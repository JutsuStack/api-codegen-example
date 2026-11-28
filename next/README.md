# api-codegen example · Next.js

Generated from [`../postman/dummyjson.postman_collection.json`](../postman/dummyjson.postman_collection.json) by
[`@jutsustack/api-codegen`](https://www.npmjs.com/package/@jutsustack/api-codegen).

- **HTTP client:** fetch (the default)
- **Bindings:** hooks for Client Components; plain async calls on the server
- **Config:** [`next-api.config.json`](next-api.config.json); generated into `src/lib/api`

Server Components call the endpoints directly (one inside a `'use cache'` function), a Route Handler forwards the typed 404, and `providers.tsx` gives the client hooks their client. Hooks are a client module: import them from `@/lib/api/hooks`.

Start with:

- [`src/lib/api/client.ts`](src/lib/api/client.ts)
- [`src/lib/data.ts`](src/lib/data.ts)
- [`src/app/page.tsx`](src/app/page.tsx)
- [`src/app/client-panel.tsx`](src/app/client-panel.tsx)
- [`src/app/api/products/[id]/route.ts`](src/app/api/products/%5Bid%5D/route.ts)

```bash
npm install
npm run dev
npm run api        # regenerate after changing the collection
npm run api:check  # fails if the generated code is out of date
```
