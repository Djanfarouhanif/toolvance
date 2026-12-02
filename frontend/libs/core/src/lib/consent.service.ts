import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SiteConfigService } from './site-config.service';

export interface ConsentState {
  /** Google Analytics 4 audience measurement. */
  analytics: boolean;
  /** Google AdSense (cookies, possibly personalized ads). */
  ads: boolean;
}

export type ConsentMode = 'builtin' | 'google';

declare global {
  interface Window {
    googlefc?: { callbackQueue?: unknown[]; showRevocationMessage?: () => void };
  }
}

const STORAGE_KEY = 'tv-consent-v1';

/**
 * Consent, in one of two modes chosen in the backend (AdSettings.consent_mode):
 *  - 'builtin': the Toolvance banner asks every visitor; nothing from Google loads before a choice.
 *  - 'google': Google's certified CMP ("Privacy & messaging"), delivered by the AdSense script,
 *    asks visitors in the EEA, UK and Switzerland. The Toolvance banner stays hidden.
 * The mode is unknown until the site configuration arrives, so nothing is shown before that.
 */
@Injectable({ providedIn: 'root' })
export class ConsentService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly siteConfig = inject(SiteConfigService);
  /** null = the visitor has not chosen yet (Toolvance banner). */
  readonly state = signal<ConsentState | null>(null);
  readonly settingsOpen = signal(false);
  /** null until the site configuration is loaded. */
  readonly mode = computed<ConsentMode | null>(() => {
    const config = this.siteConfig.config();
    if (!config) return null;
    return config.ads?.consent_mode === 'google' ? 'google' : 'builtin';
  });

  constructor() {
    if (!this.isBrowser) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ConsentState>;
        this.state.set({ analytics: parsed.analytics === true, ads: parsed.ads === true });
      }
    } catch {
      /* storage unavailable or corrupted: ask again */
    }
  }

  save(state: ConsentState): void {
    this.state.set(state);
    this.settingsOpen.set(false);
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* private mode: choice kept for this visit only */
    }
  }

  /** Footer "Cookie settings" link. */
  openSettings(): void {
    if (this.mode() !== 'google') {
      this.settingsOpen.set(true);
      return;
    }
    if (!this.isBrowser) return;
    // Google's documented way to reopen its consent message. It only appears where Google
    // asks for consent (EEA, UK, Switzerland) and once the AdSense script has loaded.
    window.googlefc = window.googlefc || {};
    window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
    window.googlefc.callbackQueue.push(() => window.googlefc?.showRevocationMessage?.());
  }
}
