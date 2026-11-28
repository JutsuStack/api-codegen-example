# api-codegen example · plain TypeScript (Node)

Generated from [`../postman/dummyjson.postman_collection.json`](../postman/dummyjson.postman_collection.json) by
[`@jutsustack/api-codegen`](https://www.npmjs.com/package/@jutsustack/api-codegen).

- **HTTP client:** fetch (the default), with middleware
- **Bindings:** none: call the endpoints directly
- **Config:** [`node-api.config.json`](node-api.config.json); generated into `src/api`

`client.ts` adds a timing middleware, retries, and error messages per status and per endpoint; `main.ts` shows `.raw()`, `errorOf()`, `getErrorMessage()` and a fallback.

Start with:

- [`src/api/client.ts`](src/api/client.ts)
- [`src/main.ts`](src/main.ts)

```bash
npm install
npm run build && npm start
npm run api        # regenerate after changing the collection
npm run api:check  # fails if the generated code is out of date
```
