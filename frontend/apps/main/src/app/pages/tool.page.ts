import { ChangeDetectionStrategy, Component, OnDestroy, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdSlotComponent, AdsenseService } from '@toolvance/adsense';
import { GUIDE_IDS, GUIDE_INDEX, Lang, ToolId } from '@toolvance/content';
import { TOOL_CONTENT } from '@toolvance/content/articles';
import { TOOLVANCE_ENV, pageUrl, toolMeta } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { SeoService } from '@toolvance/seo';
import { ContentSectionsComponent, FaqListComponent, IconComponent } from '@toolvance/shared-ui';
import { InvoiceGeneratorComponent } from '@toolvance/tools/invoice-generator';
import { ImageCompressorComponent } from '@toolvance/tools/image-compressor';
import { PdfToolsComponent } from '@toolvance/tools/pdf-tools';
import { VideoToolsComponent } from '@toolvance/tools/video-tools';
import { JsonFormatterComponent } from '@toolvance/tools/json-formatter';
import { PasswordGeneratorComponent } from '@toolvance/tools/password-generator';
import { QrCodeGeneratorComponent } from '@toolvance/tools/qr-code-generator';
import { SkillValidatorComponent } from '@toolvance/tools/skill-validator';
import { WordCounterComponent } from '@toolvance/tools/word-counter';

@Component({
  selector: 'tv-tool-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    AdSlotComponent,
    ContentSectionsComponent,
    FaqListComponent,
    IconComponent,
    WordCounterComponent,
    PasswordGeneratorComponent,
    JsonFormatterComponent,
    QrCodeGeneratorComponent,
    ImageCompressorComponent,
    SkillValidatorComponent,
    InvoiceGeneratorComponent,
    PdfToolsComponent,
    VideoToolsComponent,
  ],
  template: `
    <section class="page-hero page-hero--tool">
      <div class="container">
        <p class="eyebrow">{{ t().categories[meta().category] }}</p>
        <h1 class="display display--md">{{ content().title }}</h1>
        <p class="lead">{{ content().tagline }}</p>
        <p class="badge"><tv-icon name="shield" [size]="16" /> {{ t().tool.privacyBadge }}</p>
      </div>
    </section>

    <section class="container tool-frame" [attr.aria-label]="content().title">
      <!-- Tools rely on browser APIs: rendered client-side, the editorial content below is prerendered. -->
      @defer (on immediate) {
        @switch (tool()) {
          @case ('word-counter') { <tv-word-counter [lang]="lang()" /> }
          @case ('password-generator') { <tv-password-generator [lang]="lang()" /> }
          @case ('json-formatter') { <tv-json-formatter [lang]="lang()" /> }
          @case ('qr-code-generator') { <tv-qr-code-generator [lang]="lang()" /> }
          @case ('image-compressor') { <tv-image-compressor [lang]="lang()" /> }
          @case ('skill-validator') { <tv-skill-validator [lang]="lang()" /> }
          @case ('invoice-generator') { <tv-invoice-generator [lang]="lang()" /> }
          @case ('merge-pdf') { <tv-pdf-tools mode="merge" [lang]="lang()" /> }
          @case ('split-pdf') { <tv-pdf-tools mode="split" [lang]="lang()" /> }
          @case ('rotate-pdf') { <tv-pdf-tools mode="rotate" [lang]="lang()" /> }
          @case ('image-to-pdf') { <tv-pdf-tools mode="images" [lang]="lang()" /> }
          @case ('video-cutter') { <tv-video-tools mode="cut" [lang]="lang()" /> }
          @case ('video-compressor') { <tv-video-tools mode="compress" [lang]="lang()" /> }
          @case ('video-to-gif') { <tv-video-tools mode="gif" [lang]="lang()" /> }
          @case ('mute-video') { <tv-video-tools mode="mute" [lang]="lang()" /> }
          @case ('extract-audio') { <tv-video-tools mode="audio" [lang]="lang()" /> }
        }
      } @placeholder {
        <div class="tool tool--placeholder"><p class="hint">{{ t().tool.loading }}</p></div>
      }
    </section>

    <div class="container article-layout">
      <nav class="toc" [attr.aria-label]="t().tool.onThisPage">
        <p class="eyebrow">{{ t().tool.onThisPage }}</p>
        <ol>
          @for (s of content().sections; track s.heading; let i = $index) {
            <li><a [routerLink]="[]" [fragment]="'section-' + i">{{ s.heading }}</a></li>
          }
          <li><a [routerLink]="[]" fragment="faq">{{ t().tool.faq }}</a></li>
        </ol>
      </nav>
      <article class="prose">
        <tv-content-sections [sections]="content().sections" />
        <tv-ad-slot key="below-tool-content" [label]="t().ad" />
        <section id="faq" class="prose-section">
          <h2>{{ t().tool.faq }}</h2>
          <tv-faq-list [items]="content().faq" />
        </section>
      </article>
    </div>

    <section class="band">
      <div class="container band__grid">
        <div>
          <h2 class="display display--sm">{{ t().tool.related }}</h2>
          <ul class="link-list">
            @for (id of meta().related; track id) {
              <li>
                <a [routerLink]="url(id)">
                  <strong>{{ t().toolNames[id] }}</strong>
                  <span>{{ t().toolSummaries[id] }}</span>
                </a>
              </li>
            }
          </ul>
        </div>
        @if (guide(); as g) {
          <aside class="card">
            <p class="eyebrow">{{ t().tool.relatedGuide }}</p>
            <h3 class="card__title">{{ g.content.title }}</h3>
            <p>{{ g.content.summary }}</p>
            <a class="link-arrow" [routerLink]="g.url">{{ t().guides.read }} →</a>
          </aside>
        }
      </div>
    </section>
  `,
})
export class ToolPage implements OnDestroy {
  /** Bound from route data. */
  readonly lang = input.required<Lang>();
  readonly page = input.required<ToolId>();

  private readonly seo = inject(SeoService);
  private readonly env = inject(TOOLVANCE_ENV);
  private readonly adsense = inject(AdsenseService);

  protected readonly tool = computed(() => this.page());
  protected readonly meta = computed(() => toolMeta(this.tool()));
  protected readonly content = computed(() => TOOL_CONTENT[this.tool()][this.lang()]);
  protected readonly t = computed(() => ui(this.lang()));
  protected readonly guide = computed(() => {
    const id = GUIDE_IDS.find((g) => GUIDE_INDEX[g].relatedTool === this.tool());
    return id ? { content: GUIDE_INDEX[id][this.lang()], url: pageUrl(`guide:${id}`, this.lang()) } : null;
  });

  constructor() {
    effect(() => {
      const meta = this.meta();
      if (meta.sensitive) this.adsense.suppress('sensitive-tool');
      else this.adsense.release('sensitive-tool');
    });
    effect(() => {
      const c = this.content();
      const lang = this.lang();
      const url = this.env.origin + pageUrl(this.tool(), lang);
      this.seo.update({
        page: this.tool(),
        lang,
        title: c.metaTitle,
        description: c.metaDescription,
        jsonLd: [
          {
            '@type': 'WebApplication',
            name: c.title,
            description: c.metaDescription,
            url,
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Any (web browser)',
            inLanguage: lang,
            isAccessibleForFree: true,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          },
          {
            '@type': 'FAQPage',
            mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Toolvance', item: this.env.origin + pageUrl('home', lang) },
              { '@type': 'ListItem', position: 2, name: c.title, item: url },
            ],
          },
        ],
      });
    });
  }

  protected url(id: ToolId): string {
    return pageUrl(id, this.lang());
  }

  ngOnDestroy(): void {
    this.adsense.release('sensitive-tool');
  }
}
