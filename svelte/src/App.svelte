<script lang="ts">
  import { derived, writable } from 'svelte/store';
  import { createGetCurrentUser, createGetProduct, createLogin, getErrorMessage, pendingRequests } from './lib/api';
  import { api, session } from './lib/api/client';

  const pending = pendingRequests();

  // A query store: args may be a store; it refetches when they change.
  const id = writable(1);
  const product = createGetProduct(derived(id, (value) => ({ params: { id: value } })));

  // errorOf() types the documented 404 from the Postman "Not found" example.
  const missing = createGetProduct({ params: { id: 0 } });

  // A mutation store, a typed 400, then an authenticated call.
  let password = $state('emilyspass');
  const login = createLogin({ onSuccess: (user) => session.set(user.accessToken) });
  const loggedIn = derived(login, (state) => state.isSuccess);
  const me = createGetCurrentUser({}, { enabled: loggedIn });

  const notFound = $derived(api.products.getProduct.errorOf($missing.error));
  const failed = $derived(api.auth.login.errorOf($login.error));

  function submit(event: SubmitEvent) {
    event.preventDefault();
    void login.run({ body: { username: 'emilys', password, expiresInMins: 30 } });
  }
</script>

<main>
  <h1>@jutsustack/api-codegen · Svelte</h1>
  <p class="hint">Stores generated from postman/dummyjson.postman_collection.json · {$pending} request(s) in flight</p>

  <section class="card">
    <h2>GET /products/{$id}</h2>
    {#if $product.data}<p>#{$product.data.id} {$product.data.title} · ${$product.data.price}</p>{/if}
    {#if $product.isLoading}<p class="muted">Loading…</p>{/if}
    <div class="row">
      <button onclick={() => id.update((n) => n + 1)}>Next product</button>
      <button class="secondary" onclick={product.refetch}>Refetch</button>
    </div>
  </section>

  <section class="card">
    <h2>GET /products/0</h2>
    {#if notFound}<p class="error">{notFound.status}: {notFound.data.message}</p>{/if}
    {#if $missing.isLoading}<p class="muted">Loading…</p>{/if}
  </section>

  <section class="card">
    <h2>POST /auth/login</h2>
    <form class="row" onsubmit={submit}>
      <input bind:value={password} aria-label="password" />
      <button disabled={$login.isLoading}>Log in</button>
      <button type="button" class="secondary" onclick={() => (password = 'wrong')}>Use a wrong password</button>
    </form>
    {#if failed}
      <p class="error">{failed.status}: {failed.data.message}</p>
    {:else if $login.error}
      <p class="error">{getErrorMessage($login.error)}</p>
    {/if}
    {#if $me.data}<p class="ok">GET /auth/me → {$me.data.email}</p>{/if}
  </section>
</main>
