# api-codegen example · SolidJS

Generated from [`../postman/dummyjson.postman_collection.json`](../postman/dummyjson.postman_collection.json) by
[`@jutsustack/api-codegen`](https://www.npmjs.com/package/@jutsustack/api-codegen).

- **HTTP client:** your own transport function, written on ky
- **Bindings:** primitives
- **Config:** [`solid-api.config.json`](solid-api.config.json); generated into `src/api`

`client.ts` shows the custom route: a `Transport` that sends with any library and returns its response as is. `<ApiContext value={apiContextValue(client)}>` gives the primitives their client.

Start with:

- [`src/api/client.ts`](src/api/client.ts)
- [`src/index.tsx`](src/index.tsx)
- [`src/App.tsx`](src/App.tsx)

```bash
npm install
npm run dev
npm run api        # regenerate after changing the collection
npm run api:check  # fails if the generated code is out of date
```
