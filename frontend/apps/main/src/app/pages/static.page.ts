import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Lang, PageContent, Section } from '@toolvance/content';
import { aboutPage, privacyPage, termsPage } from '@toolvance/content/pages';
import { TOOLVANCE_ENV, fillPublisher } from '@toolvance/core';
import { SeoService } from '@toolvance/seo';
import { ContentSectionsComponent } from '@toolvance/shared-ui';

type StaticKey = 'about' | 'privacy' | 'terms';
const PAGES: Record<StaticKey, Record<Lang, PageContent>> = { about: aboutPage, privacy: privacyPage, terms: termsPage };

/** About, privacy policy and terms of use. */
@Component({
  selector: 'tv-static-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ContentSectionsComponent],
  template: `
    <section class="page-hero">
      <div class="container container--text">
        <h1 class="display display--md">{{ content().title }}</h1>
        @for (p of content().intro; track $index) {
          <p class="lead">{{ p }}</p>
        }
      </div>
    </section>
    <div class="container container--text prose section section--tight">
      <tv-content-sections [sections]="content().sections" />
    </div>
  `,
})
export class StaticPage {
  readonly lang = input.required<Lang>();
  readonly page = input.required<StaticKey>();
  private readonly seo = inject(SeoService);
  private readonly env = inject(TOOLVANCE_ENV);

  protected readonly content = computed<PageContent>(() => {
    const lang = this.lang();
    const raw = PAGES[this.page()][lang];
    const fill = (s: string) => fillPublisher(s, this.env, lang);
    const section = (s: Section): Section => ({
      heading: fill(s.heading),
      paragraphs: s.paragraphs?.map(fill),
      list: s.list?.map(fill),
      ordered: s.ordered,
    });
    return {
      title: fill(raw.title),
      metaTitle: fill(raw.metaTitle),
      metaDescription: fill(raw.metaDescription),
      intro: raw.intro.map(fill),
      sections: raw.sections.map(section),
    };
  });

  constructor() {
    effect(() => {
      const c = this.content();
      this.seo.update({ page: this.page(), lang: this.lang(), title: c.metaTitle, description: c.metaDescription });
    });
  }
}
