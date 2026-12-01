import { HTTP_TRANSFER_CACHE_ORIGIN_MAP, HttpInterceptorFn, provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, REQUEST, inject, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { DEFAULT_ENV, TOOLVANCE_ENV, resolveApiBase } from '@toolvance/core';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

/** Django on the internal network (docker: http://backend:8000/api/v1). */
const INTERNAL_API = process.env['INTERNAL_API_BASE'] || 'http://127.0.0.1:8000/api/v1';

/** Public API base seen by the browser for the request being rendered. */
function publicApiBase(): string {
  const request = inject(REQUEST, { optional: true });
  if (!request) return resolveApiBase(new URL(DEFAULT_ENV.origin).hostname); // build-time prerender
  const url = new URL(request.url);
  return resolveApiBase(url.hostname, url.origin);
}

/** Django sits behind TLS in production: tell it the original request was HTTPS. */
const forwardedProto: HttpInterceptorFn = (req, next) =>
  req.url.startsWith(INTERNAL_API) ? next(req.clone({ setHeaders: { 'X-Forwarded-Proto': 'https' } })) : next(req);

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    provideHttpClient(withFetch(), withInterceptors([forwardedProto])),
    // During SSR the API is called on the internal network, links in the HTML use the public URL.
    {
      provide: TOOLVANCE_ENV,
      useFactory: () => ({ ...DEFAULT_ENV, apiBase: INTERNAL_API, publicApiBase: publicApiBase() }),
    },
    // Lets the browser reuse the responses fetched during SSR (same cache key as its own requests).
    {
      provide: HTTP_TRANSFER_CACHE_ORIGIN_MAP,
      useFactory: () => ({ [new URL(INTERNAL_API).origin]: new URL(publicApiBase()).origin }),
    },
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
