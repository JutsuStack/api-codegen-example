import { useState } from 'react';
import type { FormEvent } from 'react';
import { getErrorMessage, useGetCurrentUser, useGetProduct, useLogin, usePendingRequests } from './api';
import { api, session } from './api/client';

export default function App() {
  const pending = usePendingRequests();
  return (
    <main>
      <h1>@jutsustack/api-codegen · React</h1>
      <p className="hint">Hooks generated from postman/dummyjson.postman_collection.json · {pending} request(s) in flight</p>
      <Product />
      <NotFound />
      <Login />
    </main>
  );
}

/** A query hook: refetches when its args change and aborts the previous call. */
function Product() {
  const [id, setId] = useState(1);
  const product = useGetProduct({ params: { id } });
  return (
    <section className="card">
      <h2>GET /products/{id}</h2>
      {product.data && (
        <p>
          #{product.data.id} {product.data.title} · ${product.data.price}
        </p>
      )}
      {product.isLoading && <p className="muted">Loading…</p>}
      <div className="row">
        <button onClick={() => setId((n) => n + 1)}>Next product</button>
        <button className="secondary" onClick={product.refetch}>
          Refetch
        </button>
      </div>
    </section>
  );
}

/** errorOf() types the documented 404 from the Postman "Not found" example. */
function NotFound() {
  const product = useGetProduct({ params: { id: 0 } });
  const notFound = api.products.getProduct.errorOf(product.error);
  return (
    <section className="card">
      <h2>GET /products/0</h2>
      {notFound && (
        <p className="error">
          {notFound.status}: {notFound.data.message}
        </p>
      )}
      {product.isLoading && <p className="muted">Loading…</p>}
    </section>
  );
}

/** A mutation hook, a typed 400, then an authenticated call with the token. */
function Login() {
  const [password, setPassword] = useState('emilyspass');
  const login = useLogin({ onSuccess: (user) => session.set(user.accessToken) });
  const failed = api.auth.login.errorOf(login.error);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    void login.run({ body: { username: 'emilys', password, expiresInMins: 30 } });
  };
  return (
    <section className="card">
      <h2>POST /auth/login</h2>
      <form className="row" onSubmit={submit}>
        <input value={password} onChange={(e) => setPassword(e.target.value)} aria-label="password" />
        <button disabled={login.isLoading}>Log in</button>
        <button type="button" className="secondary" onClick={() => setPassword('wrong')}>
          Use a wrong password
        </button>
      </form>
      {failed && (
        <p className="error">
          {failed.status}: {failed.data.message}
        </p>
      )}
      {login.error && !failed && <p className="error">{getErrorMessage(login.error)}</p>}
      {login.data && <Me />}
    </section>
  );
}

function Me() {
  const me = useGetCurrentUser();
  if (me.data) return <p className="ok">GET /auth/me → {me.data.email}</p>;
  return <p className="muted">{me.status}</p>;
}
