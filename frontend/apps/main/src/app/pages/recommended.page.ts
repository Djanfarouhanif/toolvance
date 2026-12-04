import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { Lang } from '@toolvance/content';
import { ContentApiService, OfferSummary } from '@toolvance/core';
import { SeoService } from '@toolvance/seo';
import { CopyButtonComponent, IconComponent } from '@toolvance/shared-ui';

const I18N = {
  en: {
    metaTitle: 'Recommended Tools and Services | Toolvance',
    metaDescription:
      'The services Toolvance runs on and that we recommend from our own use, with any current offers. Referral links are clearly disclosed.',
    title: 'Recommended tools',
    intro: 'The services Toolvance itself runs on, and that we can recommend from our own daily use.',
    disclosureTitle: 'Transparency',
    disclosure:
      'Links on this page are referral links: if you buy through them, Toolvance may receive a commission, at no extra cost to you. It helps keep our tools free. We only list services we use ourselves, and no partner can pay to be listed or to change what we write.',
    code: 'Promo code',
    copy: 'Copy',
    copied: 'Copied',
    copyLabel: (partner: string) => `Copy the ${partner} promo code`,
    cta: 'See the offer',
    until: (date: string) => `Offer valid until ${date}`,
    newTab: 'opens in a new tab',
    empty: 'No recommendation at the moment. Come back soon.',
    error: 'The recommendations could not be loaded. Please try again later.',
    howTitle: 'How we choose',
    how: [
      'We recommend a service only after using it for Toolvance or for our own projects.',
      'Descriptions are written by us, from our experience, not supplied by the partner.',
      'Offers and codes change: the final price and conditions are always those shown on the partner’s site.',
    ],
  },
  fr: {
    metaTitle: 'Outils et services recommandés | Toolvance',
    metaDescription:
      "Les services sur lesquels Toolvance fonctionne et que nous recommandons à l'usage, avec les offres en cours. Les liens de parrainage sont clairement signalés.",
    title: 'Outils recommandés',
    intro: 'Les services sur lesquels Toolvance fonctionne, et que nous pouvons recommander après les avoir utilisés au quotidien.',
    disclosureTitle: 'Transparence',
    disclosure:
      "Les liens de cette page sont des liens de parrainage : si vous achetez par leur intermédiaire, Toolvance peut percevoir une commission, sans surcoût pour vous. Cela contribue à garder nos outils gratuits. Nous ne présentons que des services que nous utilisons nous-mêmes, et aucun partenaire ne peut payer pour y figurer ni pour modifier ce que nous écrivons.",
    code: 'Code promo',
    copy: 'Copier',
    copied: 'Copié',
    copyLabel: (partner: string) => `Copier le code promo ${partner}`,
    cta: "Voir l'offre",
    until: (date: string) => `Offre valable jusqu'au ${date}`,
    newTab: "s'ouvre dans un nouvel onglet",
    empty: 'Aucune recommandation pour le moment. Revenez bientôt.',
    error: "Les recommandations n'ont pas pu être chargées. Réessayez plus tard.",
    howTitle: 'Comment nous choisissons',
    how: [
      "Nous ne recommandons un service qu'après l'avoir utilisé pour Toolvance ou pour nos propres projets.",
      'Les descriptions sont rédigées par nous, à partir de notre expérience, et non fournies par le partenaire.',
      "Les offres et les codes évoluent : le prix final et les conditions sont toujours ceux affichés sur le site du partenaire.",
    ],
  },
};

@Component({
  selector: 'tv-recommended-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CopyButtonComponent, IconComponent],
  template: `
    <section class="page-hero">
      <div class="container container--text">
        <h1 class="display display--md">{{ t().title }}</h1>
        <p class="lead">{{ t().intro }}</p>
      </div>
    </section>
    <div class="container container--text section section--tight">
      <aside class="alert offer-disclosure" [attr.aria-label]="t().disclosureTitle">
        <strong>{{ t().disclosureTitle }}.</strong> {{ t().disclosure }}
      </aside>

      @if (error()) {
        <p class="alert alert--error" role="alert">{{ t().error }}</p>
      } @else if (loaded() && !offers().length) {
        <p class="hint">{{ t().empty }}</p>
      }

      @for (o of offers(); track o.slug) {
        <article class="offer-card">
          <p class="eyebrow">{{ o.partner }}</p>
          <h2 class="offer-card__title">{{ o.title }}</h2>
          @for (p of paragraphs(o.description); track $index) {
            <p>{{ p }}</p>
          }
          @if (o.perk) {
            <p class="badge offer-card__perk"><tv-icon name="check" [size]="16" /> {{ o.perk }}</p>
          }
          @if (o.code) {
            <div class="offer-card__code">
              <span class="field__label">{{ t().code }}</span>
              <code class="offer-card__code-value">{{ o.code }}</code>
              <tv-copy-button [text]="o.code" [label]="t().copy" [copiedLabel]="t().copied" [ariaLabel]="t().copyLabel(o.partner)" />
            </div>
          }
          <div class="tool__actions">
            <a class="btn" [href]="goUrl(o)" target="_blank" rel="sponsored noopener">
              {{ o.cta || t().cta }} <tv-icon name="arrow" [size]="16" />
              <span class="visually-hidden">({{ t().newTab }})</span>
            </a>
            @if (o.ends_at) {
              <span class="hint">{{ t().until(date(o.ends_at)) }}</span>
            }
          </div>
        </article>
      }

      <section class="prose offer-how">
        <h2>{{ t().howTitle }}</h2>
        <ul>
          @for (item of t().how; track $index) {
            <li>{{ item }}</li>
          }
        </ul>
      </section>
    </div>
  `,
})
export class RecommendedPage {
  readonly lang = input.required<Lang>();
  private readonly api = inject(ContentApiService);
  private readonly seo = inject(SeoService);
  protected readonly t = computed(() => I18N[this.lang()]);
  protected readonly offers = signal<OfferSummary[]>([]);
  protected readonly loaded = signal(false);
  protected readonly error = signal(false);

  constructor() {
    effect(() => {
      const lang = this.lang();
      const t = I18N[lang];
      this.seo.update({ page: 'recommended', lang, title: t.metaTitle, description: t.metaDescription });
      this.loaded.set(false);
      this.error.set(false);
      this.api.offers(lang).subscribe({
        next: (list) => {
          // The API hides expired offers; this also covers a cached response.
          const now = Date.now();
          this.offers.set(list.filter((o) => !o.ends_at || Date.parse(o.ends_at) > now));
          this.loaded.set(true);
        },
        error: () => this.error.set(true),
      });
    });
  }

  protected goUrl(o: OfferSummary): string {
    return this.api.offerUrl(o.go_path);
  }

  protected paragraphs(text: string): string[] {
    return text
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
  }

  protected date(iso: string): string {
    return new Date(iso).toLocaleDateString(this.lang() === 'fr' ? 'fr-FR' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
}
