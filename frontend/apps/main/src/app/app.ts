import { ChangeDetectionStrategy, Component, PLATFORM_ID, computed, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { AdsenseService } from '@toolvance/adsense';
import { AnalyticsService } from '@toolvance/analytics';
import { LanguageService, SiteConfigService } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { ConsentBannerComponent, FooterComponent, HeaderComponent } from '@toolvance/shared-layout';
import { filter } from 'rxjs';

@Component({
  selector: 'tv-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, ConsentBannerComponent],
  template: `
    <a class="skip-link" href="#main">{{ t().skipToContent }}</a>
    <tv-header />
    <main id="main" tabindex="-1">
      <router-outlet />
    </main>
    <tv-footer />
    <tv-consent-banner />
  `,
})
export class App {
  private readonly language = inject(LanguageService);
  protected readonly t = computed(() => ui(this.language.lang()));

  constructor() {
    // Instantiated eagerly so it reacts to config + consent changes.
    inject(AdsenseService);
    const analytics = inject(AnalyticsService);
    const siteConfig = inject(SiteConfigService);
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    inject(Router)
      .events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        const lang = this.language.lang();
        siteConfig.load(lang);
        analytics.pageView(e.urlAfterRedirects.split(/[?#]/)[0], lang);
      });
  }
}
