import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdSlotComponent } from '@toolvance/adsense';
import { GuideId, Lang } from '@toolvance/content';
import { GUIDES } from '@toolvance/content/articles';
import { TOOLVANCE_ENV, pageUrl } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { SeoService } from '@toolvance/seo';
import { ContentSectionsComponent } from '@toolvance/shared-ui';

@Component({
  selector: 'tv-guide-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, AdSlotComponent, ContentSectionsComponent],
  template: `
    <article>
      <header class="page-hero">
        <div class="container container--text">
          <p class="eyebrow"><a [routerLink]="guidesUrl()">{{ t().guides.title }}</a></p>
          <h1 class="display display--md">{{ g().title }}</h1>
          <p class="meta">{{ t().guides.published }} <time [attr.datetime]="g().publishedAt">{{ date() }}</time>
            · {{ minutes() }} {{ t().guides.minRead }}</p>
        </div>
      </header>
      <div class="container container--text prose">
        @for (p of g().intro; track $index) {
          <p class="prose__intro">{{ p }}</p>
        }
        <tv-content-sections [sections]="g().sections.slice(0, 2)" idPrefix="part-" />
        <tv-ad-slot key="guide-inline" [label]="t().ad" />
        <tv-content-sections [sections]="g().sections.slice(2)" idPrefix="part-b-" />
        <aside class="card card--inline">
          <p class="eyebrow">{{ t().guides.tryTool }}</p>
          <h2 class="card__title">{{ t().toolNames[g().relatedTool] }}</h2>
          <p>{{ t().toolSummaries[g().relatedTool] }}</p>
          <a class="btn" [routerLink]="toolUrl()">{{ t().home.openTool }}</a>
        </aside>
      </div>
    </article>
  `,
})
export class GuidePage {
  readonly lang = input.required<Lang>();
  readonly guide = input.required<GuideId>();
  private readonly seo = inject(SeoService);
  private readonly env = inject(TOOLVANCE_ENV);
  protected readonly t = computed(() => ui(this.lang()));
  protected readonly g = computed(() => GUIDES[this.guide()][this.lang()]);
  protected readonly guidesUrl = computed(() => pageUrl('guides', this.lang()));
  protected readonly toolUrl = computed(() => pageUrl(this.g().relatedTool, this.lang()));
  protected readonly minutes = computed(() => {
    const g = this.g();
    const text = [...g.intro, ...g.sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.list ?? [])])].join(' ');
    return Math.max(1, Math.round(text.split(/\s+/).length / 230));
  });
  protected readonly date = computed(() =>
    new Date(this.g().publishedAt).toLocaleDateString(this.lang() === 'fr' ? 'fr-FR' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    }),
  );

  constructor() {
    effect(() => {
      const g = this.g();
      const lang = this.lang();
      const page = `guide:${this.guide()}` as const;
      this.seo.update({
        page,
        lang,
        title: g.metaTitle,
        description: g.metaDescription,
        type: 'article',
        jsonLd: [
          {
            '@type': 'Article',
            headline: g.title,
            description: g.metaDescription,
            datePublished: g.publishedAt,
            inLanguage: lang,
            mainEntityOfPage: this.env.origin + pageUrl(page, lang),
            author: { '@type': 'Organization', name: 'Toolvance' },
            publisher: { '@type': 'Organization', name: 'Toolvance' },
          },
        ],
      });
    });
  }
}
