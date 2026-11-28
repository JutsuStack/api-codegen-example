# api-codegen example · Vue

Generated from [`../postman/dummyjson.postman_collection.json`](../postman/dummyjson.postman_collection.json) by
[`@jutsustack/api-codegen`](https://www.npmjs.com/package/@jutsustack/api-codegen).

- **HTTP client:** axios: your own `axios.create()` instance, with an interceptor
- **Bindings:** composables
- **Config:** [`vue-api.config.json`](vue-api.config.json); generated into `src/api`

`app.use(createApiPlugin(client))` in `main.ts` gives the composables their client. Query args can be refs or getters.

Start with:

- [`src/api/client.ts`](src/api/client.ts)
- [`src/main.ts`](src/main.ts)
- [`src/App.vue`](src/App.vue)

```bash
npm install
npm run dev
npm run api        # regenerate after changing the collection
npm run api:check  # fails if the generated code is out of date
```
