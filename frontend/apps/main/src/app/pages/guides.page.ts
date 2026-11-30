import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GUIDE_IDS, GUIDE_INDEX, GuideId, Lang } from '@toolvance/content';
import { pageUrl } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { SeoService } from '@toolvance/seo';

@Component({
  selector: 'tv-guides-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="container">
        <h1 class="display display--lg">{{ t().guides.title }}.</h1>
        <p class="lead">{{ t().guides.intro }}</p>
      </div>
    </section>
    <section class="container section section--tight">
      <ul class="guide-list">
        @for (id of ids; track id) {
          <li class="guide-list__item">
            <p class="eyebrow">{{ t().toolNames[related(id)] }}</p>
            <h2 class="guide-list__title"><a [routerLink]="url(id)">{{ guide(id).title }}</a></h2>
            <p>{{ guide(id).summary }}</p>
            <a class="link-arrow" [routerLink]="url(id)" [attr.aria-label]="t().guides.read + ' : ' + guide(id).title">
              {{ t().guides.read }} →</a>
          </li>
        }
      </ul>
    </section>
  `,
})
export class GuidesPage {
  readonly lang = input.required<Lang>();
  private readonly seo = inject(SeoService);
  protected readonly t = computed(() => ui(this.lang()));
  protected readonly ids = GUIDE_IDS;

  constructor() {
    effect(() => {
      const t = this.t();
      this.seo.update({ page: 'guides', lang: this.lang(), title: t.guides.metaTitle, description: t.guides.metaDescription });
    });
  }

  protected related(id: GuideId) {
    return GUIDE_INDEX[id].relatedTool;
  }

  protected guide(id: GuideId) {
    return GUIDE_INDEX[id][this.lang()];
  }

  protected url(id: GuideId): string {
    return pageUrl(`guide:${id}`, this.lang());
  }
}
