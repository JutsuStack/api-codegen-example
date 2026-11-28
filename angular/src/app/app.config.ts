import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import type { HttpInterceptorFn } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideApi } from './api';
import { createAppClient } from './api/client';

/** An ordinary Angular interceptor: it sees every generated call. */
const tagRequests: HttpInterceptorFn = (req, next) =>
  next(req.clone({ setHeaders: { 'x-client': 'api-codegen-angular-example' } }));

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withFetch(), withInterceptors([tagRequests])),
    provideApi(createAppClient),
  ],
};
