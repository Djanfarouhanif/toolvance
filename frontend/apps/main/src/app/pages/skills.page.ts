import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lang } from '@toolvance/content';
import { ContentApiService, SkillSummary, TOOLVANCE_ENV, pageUrl, skillUrl } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { SeoService } from '@toolvance/seo';
import { FaqListComponent, IconComponent, formatBytes, formatNumber } from '@toolvance/shared-ui';

@Component({
  selector: 'tv-skills-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent, FaqListComponent],
  template: `
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">{{ t().skills.eyebrow }}</p>
        <h1 class="display display--lg">{{ t().skills.title }}</h1>
        <p class="lead">{{ t().skills.intro }}</p>
        <p class="badge"><tv-icon name="shield" [size]="16" /> {{ t().skills.reviewed }}</p>
      </div>
    </section>

    <section class="container section section--tight">
      <div class="toolbar">
        <label class="visually-hidden" for="skill-search">{{ t().skills.search }}</label>
        <input id="skill-search" class="input skills-search" type="search" [placeholder]="t().skills.search"
               [value]="query()" (input)="query.set($any($event.target).value)" />
        <div class="segmented" role="group" [attr.aria-label]="t().skills.category">
          <button type="button" [class.is-active]="!category()" [attr.aria-pressed]="!category()" (click)="category.set('')">
            {{ t().skills.all }}
          </button>
          @for (c of categories(); track c) {
            <button type="button" [class.is-active]="category() === c" [attr.aria-pressed]="category() === c"
                    (click)="category.set(c)">{{ catLabel(c) }}</button>
          }
        </div>
      </div>

      @if (error()) {
        <p class="alert alert--error" role="alert">{{ t().skills.error }}</p>
      } @else if (loaded() && !filtered().length) {
        <p class="hint">{{ skills().length ? t().skills.noMatch : t().skills.empty }}</p>
      }

      <ul class="skill-grid" aria-live="polite">
        @for (s of filtered(); track s.slug) {
          <li class="skill-card">
            <p class="eyebrow">{{ catLabel(s.category) }}</p>
            <h2 class="skill-card__title"><a [routerLink]="url(s.slug)">{{ s.title }}</a></h2>
            <p><code>{{ s.name }}</code></p>
            <p>{{ s.summary }}</p>
            <p class="meta">
              {{ size(s.archive_size) }} · {{ s.file_count }} {{ s.file_count === 1 ? t().skills.file : t().skills.files }}
              · {{ n(s.downloads) }} {{ t().skills.downloads }}
              @if (s.has_scripts) { · {{ t().skills.hasScripts }} }
            </p>
            <a class="link-arrow" [routerLink]="url(s.slug)" [attr.aria-label]="t().skills.view + ' : ' + s.title">{{ t().skills.view }} →</a>
          </li>
        }
      </ul>
    </section>

    <section class="band">
      <div class="container container--text prose">
        <h2>{{ t().skills.whatTitle }}</h2>
        @for (p of t().skills.what; track $index) { <p>{{ p }}</p> }
        <h2>{{ t().tool.faq }}</h2>
        <tv-faq-list [items]="t().skills.faq" />
        <p><a class="link-arrow" [routerLink]="blogUrl()">{{ t().skills.readArticle }} →</a></p>
        <p><a class="link-arrow" [routerLink]="validatorUrl()">{{ t().skills.validate }} →</a></p>
      </div>
    </section>
  `,
})
export class SkillsPage {
  readonly lang = input.required<Lang>();
  private readonly api = inject(ContentApiService);
  private readonly seo = inject(SeoService);
  private readonly env = inject(TOOLVANCE_ENV);
  protected readonly t = computed(() => ui(this.lang()));
  protected readonly skills = signal<SkillSummary[]>([]);
  protected readonly loaded = signal(false);
  protected readonly error = signal(false);
  protected readonly query = signal('');
  protected readonly category = signal('');
  protected readonly blogUrl = computed(() => pageUrl('blog', this.lang()));
  protected readonly validatorUrl = computed(() => pageUrl('skill-validator', this.lang()));
  protected readonly categories = computed(() => [...new Set(this.skills().map((s) => s.category))].sort());
  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const cat = this.category();
    return this.skills().filter(
      (s) => (!cat || s.category === cat) && (!q || `${s.title} ${s.name} ${s.summary}`.toLowerCase().includes(q)),
    );
  });

  constructor() {
    effect(() => {
      const lang = this.lang();
      const t = ui(lang);
      untracked(() => {
        this.seo.update({
          page: 'skills',
          lang,
          title: t.skills.metaTitle,
          description: t.skills.metaDescription,
          jsonLd: [{ '@type': 'FAQPage', mainEntity: t.skills.faq.map((f) => ({
            '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }],
        });
        this.api.skills(lang).subscribe({
          next: (list) => {
            this.skills.set(list);
            this.loaded.set(true);
          },
          error: () => this.error.set(true),
        });
      });
    });
  }

  protected url(slug: string): string {
    return skillUrl(this.lang(), slug);
  }

  protected catLabel(c: string): string {
    return (this.t().skills.categories as Record<string, string>)[c] ?? c;
  }

  protected size(bytes: number): string {
    return formatBytes(bytes, this.lang());
  }

  protected n(value: number): string {
    return formatNumber(value, this.lang());
  }
}
