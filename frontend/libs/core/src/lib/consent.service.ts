import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface ConsentState {
  /** Google Analytics 4 audience measurement. */
  analytics: boolean;
  /** Google AdSense (cookies, possibly personalized ads). */
  ads: boolean;
}

const STORAGE_KEY = 'tv-consent-v1';

/**
 * Minimal consent manager. Nothing from Google is loaded before a choice is made.
 *
 * Note: to serve personalized AdSense ads to EEA/UK/CH visitors, Google requires a
 * Google-certified CMP (e.g. Google "Privacy & messaging"). Swap this service for it
 * before enabling ads in those regions — the rest of the app only reads `state()`.
 */
@Injectable({ providedIn: 'root' })
export class ConsentService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  /** null = the visitor has not chosen yet. */
  readonly state = signal<ConsentState | null>(null);
  readonly settingsOpen = signal(false);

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

  openSettings(): void {
    this.settingsOpen.set(true);
  }
}
