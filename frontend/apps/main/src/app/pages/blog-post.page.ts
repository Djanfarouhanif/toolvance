import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  RESPONSE_INIT,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdSlotComponent } from '@toolvance/adsense';
import { Lang } from '@toolvance/content';
import { ContentApiService, LanguageService, PostDetail, TOOLVANCE_ENV, blogPostUrl, pageUrl } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { SeoService } from '@toolvance/seo';

@Component({
  selector: 'tv-blog-post-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, AdSlotComponent],
  template: `
    @if (post(); as p) {
      <article>
        <header class="page-hero">
          <div class="container container--text">
            <p class="eyebrow"><a [routerLink]="blogUrl()">{{ t().blog.title }}</a></p>
            <h1 class="display display--md">{{ p.title }}</h1>
            <p class="meta">
              {{ p.author }} · <time [attr.datetime]="p.published_at">{{ date(p.published_at) }}</time>
              · {{ p.reading_minutes }} {{ t().guides.minRead }}
            </p>
          </div>
        </header>
        @if (p.cover_url) {
          <div class="container container--text">
            <img class="post-cover" [src]="p.cover_url" [alt]="p.cover_alt" width="1200" height="630" />
          </div>
        }
        <div class="container container--text prose section section--tight">
          <p class="prose__intro">{{ p.excerpt }}</p>
          <!-- body_html is sanitized server-side (nh3 allow-list) and again by Angular. -->
          <div class="rich" [innerHTML]="p.body_html"></div>
          <tv-ad-slot key="guide-inline" [label]="t().ad" />
          <p><a class="link-arrow" [routerLink]="blogUrl()">← {{ t().blog.back }}</a></p>
        </div>
      </article>
    } @else if (notFound()) {
      <section class="page-hero section">
        <div class="container container--text">
          <p class="eyebrow">404</p>
          <h1 class="display display--md">{{ t().notFound.title }}</h1>
          <p class="lead">{{ t().blog.missing }}</p>
          <a class="btn" [routerLink]="blogUrl()">{{ t().blog.back }}</a>
        </div>
      </section>
    } @else if (failed()) {
      <section class="container section"><p class="alert alert--error" role="alert">{{ t().blog.error }}</p></section>
    } @else {
      <section class="container section"><p class="hint">…</p></section>
    }
  `,
})
export class BlogPostPage {
  readonly lang = input.required<Lang>();
  readonly slug = input.required<string>();
  private readonly api = inject(ContentApiService);
  private readonly seo = inject(SeoService);
  private readonly env = inject(TOOLVANCE_ENV);
  private readonly language = inject(LanguageService);
  private readonly responseInit = inject(RESPONSE_INIT, { optional: true });

  protected readonly t = computed(() => ui(this.lang()));
  protected readonly blogUrl = computed(() => pageUrl('blog', this.lang()));
  protected readonly post = signal<PostDetail | null>(null);
  protected readonly notFound = signal(false);
  protected readonly failed = signal(false);

  constructor() {
    effect(() => {
      const lang = this.lang();
      const slug = this.slug();
      untracked(() => this.load(slug, lang));
    });
  }

  private load(slug: string, lang: Lang): void {
    this.post.set(null);
    this.notFound.set(false);
    this.api.post(slug, lang).subscribe({
      next: (p) => {
        this.post.set(p);
        const alternates = Object.fromEntries(
          Object.entries(p.alternates).map(([l, s]) => [l, blogPostUrl(l as Lang, s as string)]),
        ) as Partial<Record<Lang, string>>;
        // Language switch: the translated post if it exists, else the blog index.
        this.language.alternates.set({ en: pageUrl('blog', 'en'), fr: pageUrl('blog', 'fr'), ...alternates });
        const path = blogPostUrl(lang, p.slug);
        this.seo.update({
          page: 'blog',
          lang,
          path,
          alternates,
          title: p.meta_title.includes('Toolvance') ? p.meta_title : `${p.meta_title} | Toolvance`,
          description: p.meta_description,
          type: 'article',
          image: p.cover_url || undefined,
          jsonLd: [
            {
              '@type': 'BlogPosting',
              headline: p.title,
              description: p.meta_description,
              datePublished: p.published_at,
              dateModified: p.updated_at,
              inLanguage: lang,
              mainEntityOfPage: this.env.origin + path,
              ...(p.cover_url ? { image: p.cover_url } : {}),
              author: { '@type': 'Person', name: p.author },
              publisher: { '@type': 'Organization', name: 'Toolvance' },
            },
          ],
        });
      },
      error: (e: HttpErrorResponse) => {
        if (e.status === 404) {
          this.notFound.set(true);
          if (this.responseInit) this.responseInit.status = 404;
          this.seo.update({ page: 'blog', lang, title: `${ui(lang).notFound.title} | Toolvance`, description: '', noindex: true });
        } else {
          this.failed.set(true);
        }
      },
    });
  }

  protected date(iso: string | null): string {
    return iso
      ? new Date(iso).toLocaleDateString(this.lang() === 'fr' ? 'fr-FR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      : '';
  }
}
