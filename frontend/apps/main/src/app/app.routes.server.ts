import { RenderMode, ServerRoute } from '@angular/ssr';
import { ALL_PAGES, LANGS, routePath } from '@toolvance/core';

/**
 * Every public page is prerendered to static HTML at build time, so crawlers
 * (Googlebot, the AdSense reviewer) receive the full editorial content without
 * executing JavaScript. Unknown URLs are rendered on demand with a real 404.
 */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Server, status: 302, headers: { Location: '/en' } },
  ...LANGS.flatMap((lang) =>
    ALL_PAGES.map((page) => ({ path: routePath(page, lang), renderMode: RenderMode.Prerender }) as ServerRoute),
  ),
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
