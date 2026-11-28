# api-codegen example · React

Generated from [`../postman/dummyjson.postman_collection.json`](../postman/dummyjson.postman_collection.json) by
[`@jutsustack/api-codegen`](https://www.npmjs.com/package/@jutsustack/api-codegen).

- **HTTP client:** fetch (the default)
- **Bindings:** hooks
- **Config:** [`react-api.config.json`](react-api.config.json); generated into `src/api`

The `ApiProvider` in `main.tsx` gives the generated hooks their client.

Start with:

- [`src/api/client.ts`](src/api/client.ts)
- [`src/main.tsx`](src/main.tsx)
- [`src/App.tsx`](src/App.tsx)

```bash
npm install
npm run dev
npm run api        # regenerate after changing the collection
npm run api:check  # fails if the generated code is out of date
```
