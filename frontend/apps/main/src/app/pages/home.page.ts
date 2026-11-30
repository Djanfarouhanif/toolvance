import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GUIDE_IDS, GUIDE_INDEX, GuideId, Lang } from '@toolvance/content';
import { homeIntro } from '@toolvance/content/pages';
import { TOOLS, TOOLVANCE_ENV, ToolMeta, pageUrl } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { SeoService } from '@toolvance/seo';
import { IconComponent, LogoComponent } from '@toolvance/shared-ui';

const META = {
  en: {
    title: 'Toolvance — Free, private online tools that run in your browser',
    description:
      'Word counter, password generator, JSON formatter, QR code generator and image compressor. Free, no sign-up, processed on your device, with guides.',
  },
  fr: {
    title: 'Toolvance — Outils en ligne gratuits et privés, dans votre navigateur',
    description:
      'Compteur de mots, générateur de mots de passe, formateur JSON, QR codes et compresseur d’images. Gratuits, sans inscription, traités sur votre appareil.',
  },
};

const WHY_ICONS = ['shield', 'user', 'bolt', 'book'];

@Component({
  selector: 'tv-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent, LogoComponent],
  template: `
    <section class="hero">
      <div class="container hero__inner">
        <h1 class="hero__title">
          <span class="hero__light">{{ t().home.welcome }}</span>
          <span class="hero__bold">Toolvance.</span>
        </h1>
        <p class="lead">{{ intro().heading }}</p>
        <div class="hero__actions">
          <a class="btn btn--lg" [routerLink]="[]" fragment="tools">{{ t().home.cta }}</a>
          <a class="link-arrow" [routerLink]="url('guides')">{{ t().home.learnMore }} →</a>
        </div>
      </div>
      <svg class="hero__art" viewBox="0 0 800 360" aria-hidden="true" focusable="false" preserveAspectRatio="xMaxYMax slice">
        @for (line of contours; track $index) {
          <path [attr.d]="line.d" [attr.stroke-opacity]="line.o" fill="none" stroke="currentColor" stroke-width="1.1" />
        }
      </svg>
    </section>

    <section class="section" id="tools">
      <div class="container">
        <h2 class="display display--lg">{{ t().home.toolsHeading }}</h2>
        <p class="lead lead--narrow">{{ t().home.toolsIntro }}</p>
        <ul class="feature-grid">
          @for (tool of tools; track tool.id) {
            <li class="feature">
              <tv-icon [name]="tool.icon" [size]="48" />
              <h3 class="feature__title">{{ t().toolNames[tool.id] }}</h3>
              <p>{{ t().toolSummaries[tool.id] }}</p>
              <a class="link-arrow" [routerLink]="url(tool.id)"
                 [attr.aria-label]="t().home.openTool + ' : ' + t().toolNames[tool.id]">{{ t().home.openTool }} →</a>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="band">
      <div class="container band__grid">
        <div>
          <h2 class="display display--lg">{{ t().home.guidesHeading }}</h2>
          <p class="lead">{{ t().home.guidesIntro }}</p>
          <div class="two-cols">
            @for (id of guides; track id) {
              <article class="mini-article">
                <h3><a [routerLink]="guideUrl(id)">{{ guide(id).title }}</a></h3>
                <p>{{ guide(id).summary }}</p>
              </article>
            }
          </div>
          <a class="link-arrow" [routerLink]="url('guides')">{{ t().home.allGuides }} →</a>
        </div>
        <aside class="card card--center">
          <tv-logo [size]="56" />
          <h3 class="card__title">{{ intro().whyHeading }}</h3>
          @for (p of intro().paragraphs; track $index) {
            <p>{{ p }}</p>
          }
          <a class="btn" [routerLink]="url('about')">{{ t().nav.about }}</a>
        </aside>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <ul class="feature-grid feature-grid--4">
          @for (item of intro().why; track item.title; let i = $index) {
            <li class="feature">
              <tv-icon [name]="whyIcons[i % whyIcons.length]" [size]="40" />
              <h3 class="feature__title">{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class HomePage {
  readonly lang = input.required<Lang>();
  private readonly seo = inject(SeoService);
  private readonly env = inject(TOOLVANCE_ENV);
  protected readonly t = computed(() => ui(this.lang()));
  protected readonly intro = computed(() => homeIntro[this.lang()]);
  protected readonly tools: ToolMeta[] = TOOLS;
  protected readonly guides = GUIDE_IDS.slice(0, 4);
  protected readonly whyIcons = WHY_ICONS;
  /** Abstract contour lines — a quiet, monochrome hero visual. */
  protected readonly contours = Array.from({ length: 14 }, (_, i) => {
    const y = 120 + i * 16;
    const a = 40 + i * 4;
    return {
      d: `M0 ${y + 60} C 160 ${y + 40}, 240 ${y - a}, 420 ${y - a / 2} S 640 ${y - a * 1.6}, 800 ${y - a}`,
      o: (0.15 + (i / 14) * 0.75).toFixed(2),
    };
  });

  constructor() {
    effect(() => {
      const lang = this.lang();
      this.seo.update({
        page: 'home',
        lang,
        title: META[lang].title,
        description: META[lang].description,
        jsonLd: [
          { '@type': 'WebSite', name: 'Toolvance', url: this.env.origin + pageUrl('home', lang), inLanguage: lang },
          { '@type': 'Organization', name: 'Toolvance', url: this.env.origin, logo: `${this.env.origin}/logo.svg` },
        ],
      });
    });
  }

  protected url(page: Parameters<typeof pageUrl>[0]): string {
    return pageUrl(page, this.lang());
  }

  protected guideUrl(id: GuideId): string {
    return pageUrl(`guide:${id}`, this.lang());
  }

  protected guide(id: GuideId) {
    return GUIDE_INDEX[id][this.lang()];
  }
}
