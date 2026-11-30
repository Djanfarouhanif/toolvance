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
}

const OG_LOCALE: Record<Lang, string> = { en: 'en_US', fr: 'fr_FR' };

/** Unique title/description, canonical, hreflang alternates, Open Graph and JSON-LD per page. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly env = inject(TOOLVANCE_ENV);

  update(input: SeoInput): void {
    const url = this.env.origin + pageUrl(input.page, input.lang);
    this.title.setTitle(input.title);
    this.setName('description', input.description);
    this.setName('robots', input.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    this.setProperty('og:title', input.title);
    this.setProperty('og:description', input.description);
    this.setProperty('og:type', input.type ?? 'website');
    this.setProperty('og:url', url);
    this.setProperty('og:site_name', 'Toolvance');
    this.setProperty('og:locale', OG_LOCALE[input.lang]);
    // TODO: add a 1200×630 /og-image.png and set og:image + twitter:card=summary_large_image.
    this.setName('twitter:card', 'summary');

    this.document.head.querySelectorAll('link[data-tv-seo], script[data-tv-seo]').forEach((el) => el.remove());
    if (!input.noindex) {
      this.addLink({ rel: 'canonical', href: url });
      for (const lang of LANGS) {
        this.addLink({ rel: 'alternate', hreflang: lang, href: this.env.origin + pageUrl(input.page, lang) });
      }
      this.addLink({ rel: 'alternate', hreflang: 'x-default', href: this.env.origin + pageUrl(input.page, 'en') });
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
