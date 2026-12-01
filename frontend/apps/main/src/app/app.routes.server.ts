import { RenderMode, ServerRoute } from '@angular/ssr';
import { ALL_PAGES, DYNAMIC_PAGES, LANGS, routePath } from '@toolvance/core';

/**
 * Every public page is prerendered to static HTML at build time, so crawlers
 * (Googlebot, the AdSense reviewer) receive the full editorial content without
 * executing JavaScript. Unknown URLs are rendered on demand with a real 404.
 */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Server, status: 302, headers: { Location: '/en' } },
  // Blog and skills change without a rebuild: rendered on each request (still full HTML for crawlers).
  ...LANGS.flatMap((lang) =>
    DYNAMIC_PAGES.flatMap((page) => [
      { path: routePath(page, lang), renderMode: RenderMode.Server } as ServerRoute,
      { path: `${routePath(page, lang)}/:slug`, renderMode: RenderMode.Server } as ServerRoute,
    ]),
  ),
  ...LANGS.flatMap((lang) =>
    ALL_PAGES.filter((page) => !DYNAMIC_PAGES.includes(page)).map(
      (page) => ({ path: routePath(page, lang), renderMode: RenderMode.Prerender }) as ServerRoute,
    ),
  ),
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
