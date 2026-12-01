import { ApplicationConfig, DOCUMENT, inject, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { DEFAULT_ENV, TOOLVANCE_ENV, resolveApiBase } from '@toolvance/core';
import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    provideRouter(
      appRoutes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    {
      provide: TOOLVANCE_ENV,
      useFactory: () => {
        const location = inject(DOCUMENT).location;
        const apiBase = resolveApiBase(location?.hostname, location?.origin);
        return { ...DEFAULT_ENV, apiBase, publicApiBase: apiBase };
      },
    },
  ],
};
