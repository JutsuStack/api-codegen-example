import { Component, computed, signal } from '@angular/core';
import {
  getErrorMessage,
  injectApi,
  injectGetCurrentUser,
  injectGetProduct,
  injectLogin,
  injectPendingRequests,
} from './api';
import { session } from './api/client';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  private readonly api = injectApi();
  protected readonly pending = injectPendingRequests();

  // A query: args may read signals; it refetches when they change.
  protected readonly id = signal(1);
  protected readonly product = injectGetProduct(() => ({ params: { id: this.id() } }));

  // errorOf() types the documented 404 from the Postman "Not found" example.
  protected readonly missing = injectGetProduct({ params: { id: 0 } });
  protected readonly notFound = computed(() => this.api.products.getProduct.errorOf(this.missing.error()));

  // A mutation, a typed 400, then an authenticated call.
  protected readonly password = signal('emilyspass');
  protected readonly login = injectLogin({ onSuccess: (user) => session.set(user.accessToken) });
  protected readonly failed = computed(() => this.api.auth.login.errorOf(this.login.error()));
  protected readonly me = injectGetCurrentUser({}, { enabled: () => this.login.isSuccess() });
  protected readonly message = getErrorMessage;

  protected submit(event: Event): void {
    event.preventDefault();
    void this.login.run({ body: { username: 'emilys', password: this.password(), expiresInMins: 30 } });
  }
}
