import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Lang } from '@toolvance/content';
import { TOOLVANCE_ENV } from './env';

export interface AdPlacementConfig {
  key: string;
  slot_id: string;
  format: 'auto' | 'rectangle' | 'horizontal' | 'fluid';
}

export interface SiteConfig {
  site: string;
  language: Lang;
  seo: { ga4_measurement_id?: string; [key: string]: unknown };
  feature_flags: Record<string, boolean>;
  ads: {
    enabled: boolean;
    publisher_id: string;
    require_consent: boolean;
    /** 'google': Google's certified CMP (delivered by the AdSense script) replaces the Toolvance banner. */
    consent_mode?: 'builtin' | 'google';
    placements: AdPlacementConfig[];
    excluded_paths: string[];
  };
}

/**
 * Runtime configuration from the Django backend (`/sites/{slug}/configuration/`).
 * Loaded in the browser only, so prerendered pages never depend on the API and
 * the site keeps working (without ads) if the API is down.
 */
@Injectable({ providedIn: 'root' })
export class SiteConfigService {
  private readonly http = inject(HttpClient);
  private readonly env = inject(TOOLVANCE_ENV);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private loadedLang: Lang | null = null;

  readonly config = signal<SiteConfig | null>(null);

  load(lang: Lang): void {
    if (!this.isBrowser || this.loadedLang === lang) return;
    this.loadedLang = lang;
    this.http
      .get<SiteConfig>(`${this.env.apiBase}/sites/${this.env.siteSlug}/configuration/`, { params: { lang } })
      .subscribe({
        next: (config) => this.config.set(config),
        error: () => this.config.set(null),
      });
  }
}
