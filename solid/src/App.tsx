import { createSignal } from 'solid-js';
import { createGetCurrentUser, createGetProduct, createLogin, createPendingRequests, getErrorMessage } from './api';
import { api, session } from './api/client';

export default function App() {
  const pending = createPendingRequests();
  return (
    <main>
      <h1>@jutsustack/api-codegen · Solid</h1>
      <p class="hint">Primitives on a custom ky transport, generated from postman/dummyjson.postman_collection.json · {pending()} request(s) in flight</p>
      <Product />
      <NotFound />
      <Login />
    </main>
  );
}

/** A query primitive: args may be an accessor; it refetches when they change. */
function Product() {
  const [id, setId] = createSignal(1);
  const product = createGetProduct(() => ({ params: { id: id() } }));
  return (
    <section class="card">
      <h2>GET /products/{id()}</h2>
      {product.data() && (
        <p>
          #{product.data()!.id} {product.data()!.title} · ${product.data()!.price}
        </p>
      )}
      {product.isLoading() && <p class="muted">Loading…</p>}
      <div class="row">
        <button onClick={() => setId((n) => n + 1)}>Next product</button>
        <button class="secondary" onClick={() => product.refetch()}>
          Refetch
        </button>
      </div>
    </section>
  );
}

/** errorOf() types the documented 404 from the Postman "Not found" example. */
function NotFound() {
  const product = createGetProduct({ params: { id: 0 } });
  const notFound = () => api.products.getProduct.errorOf(product.error());
  return (
    <section class="card">
      <h2>GET /products/0</h2>
      {notFound() && (
        <p class="error">
          {notFound()!.status}: {notFound()!.data.message}
        </p>
      )}
      {product.isLoading() && <p class="muted">Loading…</p>}
    </section>
  );
}

/** A mutation primitive, a typed 400, then an authenticated call. */
function Login() {
  const [password, setPassword] = createSignal('emilyspass');
  const login = createLogin({ onSuccess: (user) => session.set(user.accessToken) });
  const me = createGetCurrentUser({}, { enabled: () => login.isSuccess() });
  const failed = () => api.auth.login.errorOf(login.error());
  const submit = (event: SubmitEvent) => {
    event.preventDefault();
    void login.run({ body: { username: 'emilys', password: password(), expiresInMins: 30 } });
  };
  return (
    <section class="card">
      <h2>POST /auth/login</h2>
      <form class="row" onSubmit={submit}>
        <input value={password()} onInput={(e) => setPassword(e.currentTarget.value)} aria-label="password" />
        <button disabled={login.isLoading()}>Log in</button>
        <button type="button" class="secondary" onClick={() => setPassword('wrong')}>
          Use a wrong password
        </button>
      </form>
      {failed() && (
        <p class="error">
          {failed()!.status}: {failed()!.data.message}
        </p>
      )}
      {login.error() && !failed() && <p class="error">{getErrorMessage(login.error())}</p>}
      {me.data() && <p class="ok">GET /auth/me → {me.data()!.email}</p>}
    </section>
  );
}
