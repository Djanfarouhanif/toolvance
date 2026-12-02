import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Lang } from '@toolvance/content';
import { LANGS, PageKey, TOOLVANCE_ENV, pageUrl } from '@toolvance/core';

export interface SeoInput {
  page: PageKey;
  lang: Lang;
  title: string;
  description: string;
  type?: 'website' | 'article';
  /** Schema.org objects, rendered as JSON-LD. */
  jsonLd?: object[];
  noindex?: boolean;
  /** URL path of this page when it is not derived from `page` (blog posts, skills). */
  path?: string;
  /** Path of this content in each available language (hreflang). Missing languages are omitted. */
  alternates?: Partial<Record<Lang, string>>;
  /** Absolute image URL for social previews. */
  image?: string;
}

const OG_LOCALE: Record<Lang, string> = { en: 'en_US', fr: 'fr_FR' };

/** Site-wide social card, served from apps/main/public/og-image.png. */
const DEFAULT_IMAGE = {
  path: '/og-image.png',
  width: '1200',
  height: '630',
  alt: {
    en: 'Toolvance: free online tools that run in your browser',
    fr: 'Toolvance : outils en ligne gratuits qui fonctionnent dans votre navigateur',
  } satisfies Record<Lang, string>,
};

/** Unique title/description, canonical, hreflang alternates, Open Graph and JSON-LD per page. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly env = inject(TOOLVANCE_ENV);

  update(input: SeoInput): void {
    const path = input.path ?? pageUrl(input.page, input.lang);
    const url = this.env.origin + path;
    const alternates: Partial<Record<Lang, string>> =
      input.alternates ?? Object.fromEntries(LANGS.map((lang) => [lang, pageUrl(input.page, lang)]));
    this.title.setTitle(input.title);
    this.setName('description', input.description);
    this.setName('robots', input.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    this.setProperty('og:title', input.title);
    this.setProperty('og:description', input.description);
    this.setProperty('og:type', input.type ?? 'website');
    this.setProperty('og:url', url);
    this.setProperty('og:site_name', 'Toolvance');
    this.setProperty('og:locale', OG_LOCALE[input.lang]);
    // Pages without their own image (everything but blog posts with a cover) share the site card.
    this.setProperty('og:image', input.image ?? this.env.origin + DEFAULT_IMAGE.path);
    this.setName('twitter:card', 'summary_large_image');
    if (input.image) {
      this.meta.removeTag("property='og:image:width'");
      this.meta.removeTag("property='og:image:height'");
      this.meta.removeTag("property='og:image:alt'");
    } else {
      this.setProperty('og:image:width', DEFAULT_IMAGE.width);
      this.setProperty('og:image:height', DEFAULT_IMAGE.height);
      this.setProperty('og:image:alt', DEFAULT_IMAGE.alt[input.lang]);
    }

    this.document.head.querySelectorAll('link[data-tv-seo], script[data-tv-seo]').forEach((el) => el.remove());
    if (!input.noindex) {
      this.addLink({ rel: 'canonical', href: url });
      const langs = LANGS.filter((lang) => alternates[lang]);
      if (langs.length > 1) {
        for (const lang of langs) this.addLink({ rel: 'alternate', hreflang: lang, href: this.env.origin + alternates[lang] });
        const fallback = alternates.en ?? path;
        this.addLink({ rel: 'alternate', hreflang: 'x-default', href: this.env.origin + fallback });
      }
    }
    for (const data of input.jsonLd ?? []) {
      const script = this.document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-tv-seo', '');
      // JSON.stringify output is escaped for "<" so content cannot close the script tag.
      script.textContent = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
      this.document.head.appendChild(script);
    }
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content });
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content });
  }

  private addLink(attrs: Record<string, string>): void {
    const link = this.document.createElement('link');
    for (const [key, value] of Object.entries(attrs)) link.setAttribute(key, value);
    link.setAttribute('data-tv-seo', '');
    this.document.head.appendChild(link);
  }
}
