import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lang } from '@toolvance/content';
import { ContentApiService, PostSummary, blogPostUrl } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { SeoService } from '@toolvance/seo';

const PAGE_SIZE = 12;

@Component({
  selector: 'tv-blog-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="container">
        <h1 class="display display--lg">{{ t().blog.title }}</h1>
        <p class="lead">{{ t().blog.intro }}</p>
      </div>
    </section>
    <section class="container section section--tight">
      @if (error()) {
        <p class="alert alert--error" role="alert">{{ t().blog.error }}</p>
      } @else if (loaded() && !posts().length) {
        <p class="hint">{{ t().blog.empty }}</p>
      }
      <ul class="post-grid">
        @for (p of posts(); track p.slug) {
          <li class="post-card">
            @if (p.cover_url) {
              <a [routerLink]="url(p.slug)" tabindex="-1" aria-hidden="true">
                <img class="post-card__cover" [src]="p.cover_url" [alt]="p.cover_alt" loading="lazy" width="600" height="315" />
              </a>
            }
            <p class="meta">{{ date(p.published_at) }} · {{ p.reading_minutes }} {{ t().guides.minRead }}</p>
            <h2 class="post-card__title"><a [routerLink]="url(p.slug)">{{ p.title }}</a></h2>
            <p>{{ p.excerpt }}</p>
            <a class="link-arrow" [routerLink]="url(p.slug)" [attr.aria-label]="t().blog.read + ' : ' + p.title">{{ t().blog.read }} →</a>
          </li>
        }
      </ul>
      @if (posts().length < total()) {
        <div class="center">
          <button type="button" class="btn btn--outline" [disabled]="loading()" (click)="more()">{{ t().blog.more }}</button>
        </div>
      }
    </section>
  `,
})
export class BlogPage {
  readonly lang = input.required<Lang>();
  private readonly api = inject(ContentApiService);
  private readonly seo = inject(SeoService);
  protected readonly t = computed(() => ui(this.lang()));
  protected readonly posts = signal<PostSummary[]>([]);
  protected readonly total = signal(0);
  protected readonly loaded = signal(false);
  protected readonly loading = signal(false);
  protected readonly error = signal(false);

  constructor() {
    effect(() => {
      const lang = this.lang();
      const t = ui(lang);
      this.seo.update({ page: 'blog', lang, title: t.blog.metaTitle, description: t.blog.metaDescription });
      this.posts.set([]);
      this.load(lang, 0);
    });
  }

  protected more(): void {
    this.load(this.lang(), this.posts().length);
  }

  private load(lang: Lang, offset: number): void {
    this.loading.set(true);
    this.api.posts(lang, PAGE_SIZE, offset).subscribe({
      next: (page) => {
        this.posts.update((list) => [...list, ...page.results]);
        this.total.set(page.count);
        this.loaded.set(true);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  protected url(slug: string): string {
    return blogPostUrl(this.lang(), slug);
  }

  protected date(iso: string | null): string {
    return iso
      ? new Date(iso).toLocaleDateString(this.lang() === 'fr' ? 'fr-FR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      : '';
  }
}
