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
    case 'blog':
      return { loadComponent: () => import('./pages/blog.page').then((m) => m.BlogPage) };
    case 'recommended':
      return { loadComponent: () => import('./pages/recommended.page').then((m) => m.RecommendedPage) };
    case 'skills':
      return { loadComponent: () => import('./pages/skills.page').then((m) => m.SkillsPage) };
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

/** Content managed in the admin: /:lang/blog/:slug and /:lang/claude-skills/:slug. */
const contentRoutes: Route[] = LANGS.flatMap((lang) => [
  {
    path: `${routePath('blog', lang)}/:slug`,
    data: { lang, page: 'blog' },
    loadComponent: () => import('./pages/blog-post.page').then((m) => m.BlogPostPage),
  },
  {
    path: `${routePath('skills', lang)}/:slug`,
    data: { lang, page: 'skills' },
    loadComponent: () => import('./pages/skill.page').then((m) => m.SkillPage),
  },
]);

export const appRoutes: Route[] = [
  { path: '', pathMatch: 'full', redirectTo: 'en' },
  ...pageRoutes,
  ...contentRoutes,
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
