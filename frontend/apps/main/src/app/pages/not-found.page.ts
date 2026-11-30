import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lang } from '@toolvance/content';
import { pageUrl } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { SeoService } from '@toolvance/seo';

@Component({
  selector: 'tv-not-found-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="page-hero section">
      <div class="container container--text">
        <p class="eyebrow">404</p>
        <h1 class="display display--md">{{ t().notFound.title }}</h1>
        <p class="lead">{{ t().notFound.text }}</p>
        <a class="btn" [routerLink]="home()">{{ t().notFound.back }}</a>
      </div>
    </section>
  `,
})
export class NotFoundPage {
  readonly lang = input.required<Lang>();
  private readonly seo = inject(SeoService);
  protected readonly t = computed(() => ui(this.lang()));
  protected readonly home = computed(() => pageUrl('home', this.lang()));

  constructor() {
    effect(() =>
      this.seo.update({ page: 'home', lang: this.lang(), title: `${this.t().notFound.title} | Toolvance`, description: this.t().notFound.text, noindex: true }),
    );
  }
}
