# api-codegen example · React Native

Generated from [`../postman/dummyjson.postman_collection.json`](../postman/dummyjson.postman_collection.json) by
[`@jutsustack/api-codegen`](https://www.npmjs.com/package/@jutsustack/api-codegen).

- **HTTP client:** fetch (built into React Native)
- **Bindings:** hooks
- **Config:** [`react-native-api.config.json`](react-native-api.config.json); generated into `src/api`

Pass axios, or a `@jutsustack/react-native-fetch` client for SSL pinning and token refresh, as `http` in `client.ts` to switch. The native project is named `ApiDemo`.

Start with:

- [`src/api/client.ts`](src/api/client.ts)
- [`App.tsx`](App.tsx)
- [`__tests__/api.live.test.ts`](__tests__/api.live.test.ts)

```bash
npm install
npm start   # then npm run android / npm run ios
npm run api        # regenerate after changing the collection
npm run api:check  # fails if the generated code is out of date
```
