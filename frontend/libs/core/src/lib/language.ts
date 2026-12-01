import { DOCUMENT, Injectable, inject, signal } from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, NavigationStart, Router } from '@angular/router';
import { Lang } from '@toolvance/content';
import { filter } from 'rxjs';
import { PageKey, isLang } from './pages';

/** Tracks the language and the logical page of the current route (from route data). */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  readonly lang = signal<Lang>('en');
  readonly page = signal<PageKey>('home');
  /**
   * Equivalent URL of the current page in each language, set by pages whose URL is not
   * derived from the page registry (blog posts, skills). Reset on every navigation.
   */
  readonly alternates = signal<Partial<Record<Lang, string>> | null>(null);

  constructor() {
    const router = inject(Router);
    router.events.pipe(filter((e) => e instanceof NavigationStart)).subscribe(() => this.alternates.set(null));
    router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      let snapshot: ActivatedRouteSnapshot | null = router.routerState.snapshot.root;
      let lang: Lang | undefined;
      let page: PageKey | undefined;
      while (snapshot) {
        if (isLang(snapshot.data['lang'])) lang = snapshot.data['lang'];
        if (snapshot.data['page']) page = snapshot.data['page'];
        snapshot = snapshot.firstChild;
      }
      if (lang) {
        this.lang.set(lang);
        this.document.documentElement.lang = lang;
      }
      this.page.set(page ?? 'home');
    });
  }
}
