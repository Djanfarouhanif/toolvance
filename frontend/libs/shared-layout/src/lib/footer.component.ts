import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GUIDE_IDS, GUIDE_INDEX, GuideId } from '@toolvance/content';
import { ConsentService, LanguageService, PageKey, TOOL_IDS, pageUrl } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { LogoComponent } from '@toolvance/shared-ui';

@Component({
  selector: 'tv-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LogoComponent],
  template: `
    <footer class="site-footer">
      <div class="container site-footer__grid">
        <div class="site-footer__brand">
          <tv-logo [size]="34" />
          <p class="eyebrow">{{ t().footer.tagline }}</p>
        </div>
        <div class="site-footer__main">
          <p class="eyebrow">{{ t().footer.believe }}</p>
          <p class="site-footer__quote">“{{ t().footer.quote }}”</p>
          <div class="site-footer__cols">
            <div>
              <p class="eyebrow">{{ t().footer.tools }}</p>
              <ul>
                @for (id of tools; track id) {
                  <li><a [routerLink]="url(id)">{{ t().toolNames[id] }}</a></li>
                }
              </ul>
            </div>
            <div>
              <p class="eyebrow">{{ t().footer.learn }}</p>
              <ul>
                <li><a [routerLink]="url('skills')">{{ t().nav.skillsLong }}</a></li>
                <li><a [routerLink]="url('blog')">{{ t().nav.blog }}</a></li>
                <li><a [routerLink]="url('guides')">{{ t().nav.guides }}</a></li>
                @for (id of guides.slice(0, 3); track id) {
                  <li><a [routerLink]="guideUrl(id)">{{ guideTitle(id) }}</a></li>
                }
              </ul>
            </div>
            <div>
              <p class="eyebrow">{{ t().footer.company }}</p>
              <ul>
                <li><a [routerLink]="url('about')">{{ t().nav.about }}</a></li>
                <li><a [routerLink]="url('recommended')">{{ t().nav.recommended }}</a></li>
                <li><a [routerLink]="url('faq')">{{ t().nav.faq }}</a></li>
                <li><a [routerLink]="url('contact')">{{ t().nav.contact }}</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="container site-footer__bottom">
        <p>© {{ year }} Toolvance · {{ t().footer.rights }}</p>
        <a [routerLink]="url('terms')">{{ t().footer.terms }}</a>
        <a [routerLink]="url('privacy')">{{ t().footer.privacy }}</a>
        <button type="button" class="link-button" (click)="consent.openSettings()">{{ t().footer.cookies }}</button>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  private readonly language = inject(LanguageService);
  protected readonly consent = inject(ConsentService);
  protected readonly t = computed(() => ui(this.language.lang()));
  protected readonly tools = TOOL_IDS;
  protected readonly guides = GUIDE_IDS;
  protected readonly year = new Date().getFullYear();

  protected url(page: PageKey): string {
    return pageUrl(page, this.language.lang());
  }

  protected guideUrl(id: GuideId): string {
    return pageUrl(`guide:${id}`, this.language.lang());
  }

  protected guideTitle(id: (typeof GUIDE_IDS)[number]): string {
    return GUIDE_INDEX[id][this.language.lang()].title;
  }
}
