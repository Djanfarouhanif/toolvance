import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { LanguageService, pageUrl } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { IconComponent, LogoComponent } from '@toolvance/shared-ui';
import { filter } from 'rxjs';

@Component({
  selector: 'tv-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, LogoComponent, IconComponent],
  template: `
    <header class="site-header">
      <div class="container site-header__inner">
        <a class="site-header__brand" [routerLink]="links().home" aria-label="Toolvance">
          <tv-logo [size]="34" />
          <span class="site-header__name">toolvance</span>
        </a>
        <button type="button" class="site-header__toggle" [attr.aria-expanded]="open()" aria-controls="main-nav"
                (click)="open.set(!open())">
          <tv-icon [name]="open() ? 'close' : 'menu'" [size]="26" />
          <span class="visually-hidden">{{ t().menu }}</span>
        </button>
        <nav id="main-nav" class="site-nav" [class.is-open]="open()" [attr.aria-label]="t().menu">
          <a [routerLink]="links().home" fragment="tools">{{ t().nav.tools }}</a>
          <a [routerLink]="links().skills" routerLinkActive="is-active">{{ t().nav.skills }}</a>
          <a [routerLink]="links().guides" routerLinkActive="is-active">{{ t().nav.guides }}</a>
          <a [routerLink]="links().blog" routerLinkActive="is-active">{{ t().nav.blog }}</a>
          <a [routerLink]="links().recommended" routerLinkActive="is-active">{{ t().nav.recommendedShort }}</a>
          <a [routerLink]="links().about" routerLinkActive="is-active">{{ t().nav.about }}</a>
          <a [routerLink]="links().faq" routerLinkActive="is-active">{{ t().nav.faq }}</a>
          <a class="site-nav__strong" [routerLink]="links().contact" routerLinkActive="is-active">{{ t().nav.contact }}</a>
          <a class="site-nav__lang" [routerLink]="links().otherLang" [attr.hreflang]="otherLang()"
             [attr.lang]="otherLang()" [attr.aria-label]="t().switchLanguageLabel">{{ t().switchLanguage }}</a>
        </nav>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  private readonly language = inject(LanguageService);
  protected readonly open = signal(false);
  protected readonly t = computed(() => ui(this.language.lang()));
  protected readonly otherLang = computed(() => (this.language.lang() === 'en' ? 'fr' : 'en'));
  protected readonly links = computed(() => {
    const lang = this.language.lang();
    return {
      home: pageUrl('home', lang),
      guides: pageUrl('guides', lang),
      blog: pageUrl('blog', lang),
      recommended: pageUrl('recommended', lang),
      skills: pageUrl('skills', lang),
      about: pageUrl('about', lang),
      faq: pageUrl('faq', lang),
      contact: pageUrl('contact', lang),
      // Blog posts / skills publish their own translated URL; otherwise use the page registry.
      otherLang: this.language.alternates()?.[this.otherLang()] ?? pageUrl(this.language.page(), this.otherLang()),
    };
  });

  constructor() {
    inject(Router)
      .events.pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.open.set(false));
  }
}
