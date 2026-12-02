import { ChangeDetectionStrategy, Component, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConsentService, LanguageService, pageUrl } from '@toolvance/core';
import { ui } from '@toolvance/i18n';

/**
 * Consent dialog: shown in the browser until a choice is made, reopened from the footer.
 * Hidden when Google's CMP handles consent, and until the site configuration says which mode applies.
 */
@Component({
  selector: 'tv-consent-banner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    @if (visible()) {
      <section class="consent" role="dialog" aria-modal="false" aria-labelledby="consent-title">
        <h2 id="consent-title" class="consent__title">{{ t().consent.title }}</h2>
        <p class="consent__text">
          {{ t().consent.text }}
          <a [routerLink]="privacyUrl()">{{ t().footer.privacy }}</a>
        </p>
        @if (customizing()) {
          <div class="consent__options">
            <label class="check">
              <input type="checkbox" [checked]="analytics()" (change)="analytics.set($any($event.target).checked)" />
              <span>{{ t().consent.analytics }}</span>
            </label>
            <label class="check">
              <input type="checkbox" [checked]="ads()" (change)="ads.set($any($event.target).checked)" />
              <span>{{ t().consent.ads }}</span>
            </label>
          </div>
        }
        <div class="consent__actions">
          <button type="button" class="btn" (click)="choose(false, false)">{{ t().consent.rejectAll }}</button>
          @if (customizing()) {
            <button type="button" class="btn btn--outline" (click)="choose(analytics(), ads())">{{ t().consent.save }}</button>
          } @else {
            <button type="button" class="btn btn--outline" (click)="customize()">{{ t().consent.customize }}</button>
          }
          <button type="button" class="btn" (click)="choose(true, true)">{{ t().consent.acceptAll }}</button>
        </div>
      </section>
    }
  `,
})
export class ConsentBannerComponent {
  private readonly consent = inject(ConsentService);
  private readonly language = inject(LanguageService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  protected readonly t = computed(() => ui(this.language.lang()));
  protected readonly privacyUrl = computed(() => pageUrl('privacy', this.language.lang()));
  protected readonly customizing = signal(false);
  protected readonly analytics = signal(false);
  protected readonly ads = signal(false);

  protected readonly visible = computed(
    () =>
      this.isBrowser &&
      this.consent.mode() === 'builtin' &&
      (this.consent.state() === null || this.consent.settingsOpen()),
  );

  protected customize(): void {
    const current = this.consent.state();
    this.analytics.set(current?.analytics ?? false);
    this.ads.set(current?.ads ?? false);
    this.customizing.set(true);
  }

  protected choose(analytics: boolean, ads: boolean): void {
    this.consent.save({ analytics, ads });
    this.customizing.set(false);
  }
}
