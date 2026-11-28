'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { getErrorMessage } from '@/lib/api';
import { useGetCurrentUser, useGetProduct, useLogin, usePendingRequests } from '@/lib/api/hooks';
import { api, session } from '@/lib/api/client';

/** Client Component: the generated hooks, in the browser. */
export function ClientPanel() {
  const pending = usePendingRequests();
  const [id, setId] = useState(1);
  const product = useGetProduct({ params: { id } });
  const [password, setPassword] = useState('emilyspass');
  const login = useLogin({ onSuccess: (user) => session.set(user.accessToken) });
  const failed = api.auth.login.errorOf(login.error);
  const me = useGetCurrentUser({}, { enabled: login.isSuccess });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void login.run({ body: { username: 'emilys', password, expiresInMins: 30 } });
  };

  return (
    <>
      <section className="card">
        <h2>Client hook · GET /products/{id}</h2>
        {product.data && (
          <p>
            #{product.data.id} {product.data.title} · ${product.data.price}
          </p>
        )}
        {product.isLoading && <p className="muted">Loading…</p>}
        <div className="row">
          <button onClick={() => setId((n) => n + 1)}>Next product</button>
          <span className="muted">{pending} request(s) in flight</span>
        </div>
      </section>

      <section className="card">
        <h2>Client hook · POST /auth/login</h2>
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
        {me.data && <p className="ok">GET /auth/me → {me.data.email}</p>}
      </section>
    </>
  );
}
