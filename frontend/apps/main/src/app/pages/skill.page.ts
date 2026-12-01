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
import { AnalyticsService } from '@toolvance/analytics';
import { Lang } from '@toolvance/content';
import { ContentApiService, LanguageService, SkillDetail, TOOLVANCE_ENV, pageUrl, skillUrl } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { SeoService } from '@toolvance/seo';
import { CopyButtonComponent, IconComponent, formatBytes, formatNumber } from '@toolvance/shared-ui';

type InstallTab = 'apps' | 'code' | 'api';

@Component({
  selector: 'tv-skill-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, AdSlotComponent, IconComponent, CopyButtonComponent],
  template: `
    @if (skill(); as s) {
      <section class="page-hero page-hero--tool">
        <div class="container">
          <p class="eyebrow"><a [routerLink]="libraryUrl()">{{ t().skills.title }}</a> · {{ catLabel(s.category) }}</p>
          <h1 class="display display--md">{{ s.title }}</h1>
          <p class="lead">{{ s.summary }}</p>
          @if (!s.translated && lang() === 'fr') {
            <p class="hint">{{ t().skills.notTranslated }}</p>
          }
        </div>
      </section>

      <section class="container tool-frame">
        <div class="tool tool--split">
          <div class="tool__main">
            <h2 class="tool__subtitle">SKILL.md</h2>
            <dl class="skill-meta">
              <div><dt>name</dt><dd><code>{{ s.name }}</code></dd></div>
              <div><dt>description</dt><dd>{{ s.description }}</dd></div>
              @if (s.license) { <div><dt>license</dt><dd>{{ s.license }}</dd></div> }
              <div><dt>{{ t().skills.author }}</dt><dd>{{ s.author }}
                @if (s.source_url) { · <a [href]="s.source_url" target="_blank" rel="noopener nofollow">{{ t().skills.sourceLink }}</a> }</dd></div>
            </dl>
            <details class="encoded">
              <summary>{{ t().skills.preview }}</summary>
              <div class="rich rich--small" [innerHTML]="s.skill_md_html"></div>
            </details>
            <details class="encoded">
              <summary>{{ t().skills.source }}</summary>
              <pre>{{ s.skill_md }}</pre>
            </details>
            <h2 class="tool__subtitle">{{ t().skills.contents }} ({{ s.files.length }})</h2>
            <ul class="file-list">
              @for (f of s.files; track f.path) {
                <li><code>{{ f.path }}</code><span>{{ size(f.size) }}</span></li>
              }
            </ul>
          </div>
          <aside class="tool__side tool__side--center">
            <a class="btn btn--lg" [href]="downloadUrl()" download (click)="onDownload()">
              <tv-icon name="download" [size]="18" /> {{ t().skills.download }}
            </a>
            <p class="meta center">{{ s.slug }}.zip · {{ size(s.archive_size) }} · {{ n(s.downloads) }} {{ t().skills.downloads }}</p>
            <div class="checks-list">
              <p><tv-icon name="check" [size]="16" /> {{ t().skills.validated }}</p>
              @if (s.has_scripts) {
                <p class="warn"><tv-icon name="shield" [size]="16" /> {{ t().skills.scriptsWarning }}</p>
              } @else {
                <p><tv-icon name="check" [size]="16" /> {{ t().skills.noScripts }}</p>
              }
              @if (s.network_access) {
                <p class="warn"><tv-icon name="shield" [size]="16" /> {{ t().skills.networkWarning }}</p>
              }
            </div>
            <details class="encoded">
              <summary>SHA-256</summary>
              <pre>{{ s.sha256 }}</pre>
              <tv-copy-button [text]="s.sha256" [label]="t().copy" [copiedLabel]="t().copied" />
            </details>
          </aside>
        </div>
      </section>

      <div class="container container--text section section--tight prose">
        <h2>{{ t().skills.installTitle }}</h2>
        <div class="tabs" role="tablist">
          @for (tab of tabs; track tab) {
            <button type="button" role="tab" [attr.aria-selected]="installTab() === tab" [class.is-active]="installTab() === tab"
                    (click)="installTab.set(tab)">{{ t().skills.install[tab].label }}</button>
          }
        </div>
        <ol class="steps">
          @for (step of t().skills.install[installTab()].steps; track $index) {
            <li>{{ fill(step, s.slug) }}</li>
          }
        </ol>
        <p class="hint">{{ t().skills.install[installTab()].note }}</p>

        @if (s.body_html) {
          <div class="rich" [innerHTML]="s.body_html"></div>
        }
        <tv-ad-slot key="below-tool-content" [label]="t().ad" />
        <p><a class="link-arrow" [routerLink]="libraryUrl()">← {{ t().skills.back }}</a></p>
      </div>
    } @else if (notFound()) {
      <section class="page-hero section">
        <div class="container container--text">
          <p class="eyebrow">404</p>
          <h1 class="display display--md">{{ t().notFound.title }}</h1>
          <p class="lead">{{ t().skills.missing }}</p>
          <a class="btn" [routerLink]="libraryUrl()">{{ t().skills.back }}</a>
        </div>
      </section>
    } @else if (failed()) {
      <section class="container section"><p class="alert alert--error" role="alert">{{ t().skills.error }}</p></section>
    } @else {
      <section class="container section"><p class="hint">…</p></section>
    }
  `,
})
export class SkillPage {
  readonly lang = input.required<Lang>();
  readonly slug = input.required<string>();
  private readonly api = inject(ContentApiService);
  private readonly seo = inject(SeoService);
  private readonly env = inject(TOOLVANCE_ENV);
  private readonly analytics = inject(AnalyticsService);
  private readonly language = inject(LanguageService);
  private readonly responseInit = inject(RESPONSE_INIT, { optional: true });

  protected readonly tabs: InstallTab[] = ['apps', 'code', 'api'];
  protected readonly installTab = signal<InstallTab>('apps');
  protected readonly t = computed(() => ui(this.lang()));
  protected readonly libraryUrl = computed(() => pageUrl('skills', this.lang()));
  protected readonly skill = signal<SkillDetail | null>(null);
  protected readonly notFound = signal(false);
  protected readonly failed = signal(false);
  protected readonly downloadUrl = computed(() => this.api.downloadUrl(this.slug()));

  constructor() {
    effect(() => {
      const lang = this.lang();
      const slug = this.slug();
      untracked(() => this.load(slug, lang));
    });
  }

  private load(slug: string, lang: Lang): void {
    this.skill.set(null);
    this.notFound.set(false);
    this.api.skill(slug, lang).subscribe({
      next: (s) => {
        this.skill.set(s);
        const alternates = { en: skillUrl('en', s.slug), fr: skillUrl('fr', s.slug) };
        this.language.alternates.set(alternates);
        const path = skillUrl(lang, s.slug);
        this.seo.update({
          page: 'skills',
          lang,
          path,
          alternates,
          title: s.meta_title.includes('Toolvance') ? s.meta_title : `${s.meta_title} | Toolvance`,
          description: s.meta_description,
          jsonLd: [
            {
              '@type': 'SoftwareSourceCode',
              name: s.title,
              description: s.description,
              url: this.env.origin + path,
              programmingLanguage: 'Markdown',
              runtimePlatform: 'Claude',
              ...(s.license ? { license: s.license } : {}),
              author: { '@type': 'Person', name: s.author },
            },
          ],
        });
      },
      error: (e: HttpErrorResponse) => {
        if (e.status === 404) {
          this.notFound.set(true);
          if (this.responseInit) this.responseInit.status = 404;
          this.seo.update({ page: 'skills', lang, title: `${ui(lang).notFound.title} | Toolvance`, description: '', noindex: true });
        } else {
          this.failed.set(true);
        }
      },
    });
  }

  /** The API counts the download itself; this only feeds the per-tool analytics. */
  protected onDownload(): void {
    this.analytics.track('download', 'claude-skills', this.lang());
  }

  protected fill(text: string, slug: string): string {
    return text.replaceAll('{slug}', slug);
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
