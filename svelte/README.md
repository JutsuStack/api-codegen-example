# api-codegen example · Svelte

Generated from [`../postman/dummyjson.postman_collection.json`](../postman/dummyjson.postman_collection.json) by
[`@jutsustack/api-codegen`](https://www.npmjs.com/package/@jutsustack/api-codegen).

- **HTTP client:** fetch (the default)
- **Bindings:** stores
- **Config:** [`svelte-api.config.json`](svelte-api.config.json); generated into `src/lib/api`

`configureApi(client)` in `main.ts` sets one client for the app; `setApiContext(client)` scopes one to a component tree instead. Query args can be stores.

Start with:

- [`src/lib/api/client.ts`](src/lib/api/client.ts)
- [`src/main.ts`](src/main.ts)
- [`src/App.svelte`](src/App.svelte)

```bash
npm install
npm run dev
npm run api        # regenerate after changing the collection
npm run api:check  # fails if the generated code is out of date
```
