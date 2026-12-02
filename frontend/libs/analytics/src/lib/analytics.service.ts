import { HttpClient } from '@angular/common/http';
import { DOCUMENT, Injectable, PLATFORM_ID, effect, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Lang, ToolId } from '@toolvance/content';
import { ConsentService, SiteConfigService, TOOLVANCE_ENV } from '@toolvance/core';

export type ToolEvent = 'tool_used' | 'download' | 'copy' | 'tool_error';
/** Tool slugs known to the backend: the pilot tools plus the skills library. */
export type TrackedTool = ToolId | 'claude-skills';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Two layers:
 *  1. First-party, cookieless, anonymous counters sent to Django (page, event, language).
 *     Never includes tool input, file names or query strings.
 *  2. Google Analytics 4, loaded only after explicit consent through the Toolvance banner, with
 *     Consent Mode v2. When Google's CMP handles consent the banner is hidden, so GA4 stays off.
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly http = inject(HttpClient);
  private readonly env = inject(TOOLVANCE_ENV);
  private readonly document = inject(DOCUMENT);
  private readonly consent = inject(ConsentService);
  private readonly siteConfig = inject(SiteConfigService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  /** One "tool_used" per tool and page view, to keep counts meaningful and cheap. */
  private usedThisView = new Set<TrackedTool>();
  private gaLoaded = false;

  constructor() {
    if (!this.isBrowser) return;
    effect(() => {
      const consent = this.consent.state();
      const gaId = this.siteConfig.config()?.seo?.ga4_measurement_id;
      if (consent?.analytics && gaId && /^G-[A-Z0-9]{4,12}$/.test(gaId)) this.loadGa(gaId);
      if (this.gaLoaded) {
        window.gtag?.('consent', 'update', {
          analytics_storage: consent?.analytics ? 'granted' : 'denied',
          ad_storage: consent?.ads ? 'granted' : 'denied',
          ad_user_data: consent?.ads ? 'granted' : 'denied',
          ad_personalization: consent?.ads ? 'granted' : 'denied',
        });
      }
    });
  }

  pageView(path: string, lang: Lang): void {
    this.usedThisView.clear();
    this.send({ event_type: 'page_view', page: path, language: lang });
    window.gtag?.('event', 'page_view', { page_path: path });
  }

  track(event: ToolEvent, tool: TrackedTool, lang: Lang): void {
    if (!this.isBrowser) return;
    if (event === 'tool_used') {
      if (this.usedThisView.has(tool)) return;
      this.usedThisView.add(tool);
    }
    this.send({ event_type: event, tool, page: this.document.location.pathname, language: lang });
    window.gtag?.('event', event, { tool });
  }

  private send(body: Record<string, string>): void {
    if (!this.isBrowser) return;
    this.http
      .post(`${this.env.apiBase}/analytics/events/`, { site: this.env.siteSlug, ...body })
      .subscribe({ error: () => undefined });
  }

  private loadGa(id: string): void {
    if (this.gaLoaded) return;
    this.gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.gtag('js', new Date());
    window.gtag('config', id, { anonymize_ip: true, send_page_view: false });
    const script = this.document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    this.document.head.appendChild(script);
  }
}
