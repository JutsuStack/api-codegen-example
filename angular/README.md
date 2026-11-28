# api-codegen example · Angular

Generated from [`../postman/dummyjson.postman_collection.json`](../postman/dummyjson.postman_collection.json) by
[`@jutsustack/api-codegen`](https://www.npmjs.com/package/@jutsustack/api-codegen).

- **HTTP client:** Angular's `HttpClient`, so interceptors apply
- **Bindings:** signals, through DI
- **Config:** [`angular-api.config.json`](angular-api.config.json); generated into `src/app/api`

`provideApi(createAppClient)` in `app.config.ts` creates the client in an injection context, so it can `inject(HttpClient)`. The `tagRequests` interceptor runs on every generated call.

Start with:

- [`src/app/api/client.ts`](src/app/api/client.ts)
- [`src/app/app.config.ts`](src/app/app.config.ts)
- [`src/app/app.ts`](src/app/app.ts)
- [`src/app/app.html`](src/app/app.html)

```bash
npm install
npm start
npm run api        # regenerate after changing the collection
npm run api:check  # fails if the generated code is out of date
```
