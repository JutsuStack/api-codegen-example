<script setup lang="ts">
import { computed, ref } from 'vue';
import { getErrorMessage, useGetCurrentUser, useGetProduct, useLogin, usePendingRequests } from './api';
import { api, session } from './api/client';

const pending = usePendingRequests();

// A query composable: args may be a getter; it refetches when they change.
const id = ref(1);
const product = useGetProduct(() => ({ params: { id: id.value } }));

// errorOf() types the documented 404 from the Postman "Not found" example.
const missing = useGetProduct({ params: { id: 0 } });
const notFound = computed(() => api.products.getProduct.errorOf(missing.error.value));

// A mutation composable, a typed 400, then an authenticated call.
const password = ref('emilyspass');
const login = useLogin({ onSuccess: (user) => session.set(user.accessToken) });
const failed = computed(() => api.auth.login.errorOf(login.error.value));
const me = useGetCurrentUser({}, { enabled: () => login.isSuccess.value });

function submit() {
  void login.run({ body: { username: 'emilys', password: password.value, expiresInMins: 30 } });
}
</script>

<template>
  <main>
    <h1>@jutsustack/api-codegen · Vue</h1>
    <p class="hint">Composables on axios, generated from postman/dummyjson.postman_collection.json · {{ pending }} request(s) in flight</p>

    <section class="card">
      <h2>GET /products/{{ id }}</h2>
      <p v-if="product.data.value">#{{ product.data.value.id }} {{ product.data.value.title }} · ${{ product.data.value.price }}</p>
      <p v-if="product.isLoading.value" class="muted">Loading…</p>
      <div class="row">
        <button @click="id++">Next product</button>
        <button class="secondary" @click="product.refetch">Refetch</button>
      </div>
    </section>

    <section class="card">
      <h2>GET /products/0</h2>
      <p v-if="notFound" class="error">{{ notFound.status }}: {{ notFound.data.message }}</p>
      <p v-if="missing.isLoading.value" class="muted">Loading…</p>
    </section>

    <section class="card">
      <h2>POST /auth/login</h2>
      <form class="row" @submit.prevent="submit">
        <input v-model="password" aria-label="password" />
        <button :disabled="login.isLoading.value">Log in</button>
        <button type="button" class="secondary" @click="password = 'wrong'">Use a wrong password</button>
      </form>
      <p v-if="failed" class="error">{{ failed.status }}: {{ failed.data.message }}</p>
      <p v-else-if="login.error.value" class="error">{{ getErrorMessage(login.error.value) }}</p>
      <p v-if="me.data.value" class="ok">GET /auth/me → {{ me.data.value.email }}</p>
    </section>
  </main>
</template>
