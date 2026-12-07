import { DOCUMENT, Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ConsentService, SiteConfigService } from '@toolvance/core';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Central AdSense control. Ads render only when ALL of these hold:
 *  - the backend says ads are enabled (publisher id set AND domain approved by AdSense),
 *  - the visitor consented through the Toolvance banner (when required), or Google's CMP handles consent,
 *  - the current page is not excluded and no sensitive operation is running.
 * The script is never loaded otherwise.
 */
@Injectable({ providedIn: 'root' })
export class AdsenseService {
  private readonly document = inject(DOCUMENT);
  private readonly siteConfig = inject(SiteConfigService);
  private readonly consent = inject(ConsentService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly suppressors = signal<ReadonlySet<string>>(new Set());
  private scriptLoaded = false;

  readonly ads = computed(() => this.siteConfig.config()?.ads ?? null);

  /** True when ads may be shown on the current page. */
  readonly active = computed(() => {
    const ads = this.ads();
    if (!this.isBrowser || !ads?.enabled || !ads.publisher_id) return false;
    // With Google's CMP, the AdSense script itself asks for consent where the law requires it
    // and serves ads according to the answer (TCF), so it must load before any choice.
    const googleCmp = this.consent.mode() === 'google';
    if (!googleCmp && ads.require_consent && !this.consent.state()?.ads) return false;
    if (this.suppressors().size > 0) return false;
    const path = this.document.location.pathname;
    return !ads.excluded_paths.some((p) => path.startsWith(p));
  });

  constructor() {
    effect(() => {
      if (this.active()) this.loadScript(this.ads()!.publisher_id);
    });
  }

  placement(key: string) {
    return this.ads()?.placements.find((p) => p.key === key) ?? null;
  }

  /** Hide all ads while a sensitive operation runs (e.g. a password is displayed). */
  suppress(reason: string): void {
    this.suppressors.update((s) => new Set(s).add(reason));
  }

  release(reason: string): void {
    this.suppressors.update((s) => {
      const next = new Set(s);
      next.delete(reason);
      return next;
    });
  }

  private loadScript(publisherId: string): void {
    if (this.scriptLoaded) return;
    this.scriptLoaded = true;
    // index.html already loads it on every page: a second copy would make AdSense throw.
    if (this.document.querySelector('script[src*="pagead/js/adsbygoogle.js"]')) return;
    const script = this.document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(publisherId)}`;
    this.document.head.appendChild(script);
  }
}
