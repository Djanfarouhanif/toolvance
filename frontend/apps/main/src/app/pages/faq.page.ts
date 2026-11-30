import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Lang } from '@toolvance/content';
import { siteFaq } from '@toolvance/content/pages';
import { TOOLVANCE_ENV, fillPublisher } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { SeoService } from '@toolvance/seo';
import { FaqListComponent } from '@toolvance/shared-ui';

@Component({
  selector: 'tv-faq-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FaqListComponent],
  template: `
    <section class="page-hero">
      <div class="container container--text">
        <h1 class="display display--md">{{ t().faqPage.title }}</h1>
      </div>
    </section>
    <div class="container container--text section section--tight">
      <tv-faq-list [items]="items()" />
    </div>
  `,
})
export class FaqPage {
  readonly lang = input.required<Lang>();
  private readonly seo = inject(SeoService);
  private readonly env = inject(TOOLVANCE_ENV);
  protected readonly t = computed(() => ui(this.lang()));
  protected readonly items = computed(() =>
    siteFaq[this.lang()].map((f) => ({ q: fillPublisher(f.q, this.env, this.lang()), a: fillPublisher(f.a, this.env, this.lang()) })),
  );

  constructor() {
    effect(() => {
      const t = this.t();
      this.seo.update({
        page: 'faq',
        lang: this.lang(),
        title: t.faqPage.metaTitle,
        description: t.faqPage.metaDescription,
        jsonLd: [
          {
            '@type': 'FAQPage',
            mainEntity: this.items().map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          },
        ],
      });
    });
  }
}
