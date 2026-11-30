import { Route } from '@angular/router';
import { GuideId } from '@toolvance/content';
import { ALL_PAGES, LANGS, PageKey, TOOL_IDS, routePath } from '@toolvance/core';

function componentFor(page: PageKey): Pick<Route, 'loadComponent'> {
  if ((TOOL_IDS as string[]).includes(page)) {
    return { loadComponent: () => import('./pages/tool.page').then((m) => m.ToolPage) };
  }
  if (page.startsWith('guide:')) {
    return { loadComponent: () => import('./pages/guide.page').then((m) => m.GuidePage) };
  }
  switch (page) {
    case 'home':
      return { loadComponent: () => import('./pages/home.page').then((m) => m.HomePage) };
    case 'guides':
      return { loadComponent: () => import('./pages/guides.page').then((m) => m.GuidesPage) };
    case 'contact':
      return { loadComponent: () => import('./pages/contact.page').then((m) => m.ContactPage) };
    case 'faq':
      return { loadComponent: () => import('./pages/faq.page').then((m) => m.FaqPage) };
    default:
      return { loadComponent: () => import('./pages/static.page').then((m) => m.StaticPage) };
  }
}

/** One explicit route per page and language, generated from the page registry. */
const pageRoutes: Route[] = LANGS.flatMap((lang) =>
  ALL_PAGES.map((page) => ({
    path: routePath(page, lang),
    pathMatch: 'full' as const,
    data: {
      lang,
      page,
      ...(page.startsWith('guide:') ? { guide: page.slice(6) as GuideId } : {}),
    },
    ...componentFor(page),
  })),
);

export const appRoutes: Route[] = [
  { path: '', pathMatch: 'full', redirectTo: 'en' },
  ...pageRoutes,
  {
    path: 'fr/**',
    data: { lang: 'fr', page: 'home' },
    loadComponent: () => import('./pages/not-found.page').then((m) => m.NotFoundPage),
  },
  {
    path: '**',
    data: { lang: 'en', page: 'home' },
    loadComponent: () => import('./pages/not-found.page').then((m) => m.NotFoundPage),
  },
];
