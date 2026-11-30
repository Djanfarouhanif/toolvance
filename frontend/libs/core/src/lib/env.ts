import { InjectionToken } from '@angular/core';

/** Static, build-time settings of a Toolvance app. */
export interface ToolvanceEnv {
  /** Site slug in the Django backend. */
  siteSlug: string;
  /** Public origin, used for canonical URLs, hreflang and the sitemap. */
  origin: string;
  /** Base URL of the Django API (same origin behind Nginx). */
  apiBase: string;
  /** Publisher identity shown on About / Privacy / Contact pages. */
  publisher: { name: string; country: Record<'en' | 'fr', string>; email: string };
}

export const TOOLVANCE_ENV = new InjectionToken<ToolvanceEnv>('TOOLVANCE_ENV');

/**
 * Default settings for toolvance.tech.
 * TODO(publisher): replace the publisher placeholders with the real legal identity
 * before submitting the site to AdSense — an identifiable owner is part of the review.
 */
export const DEFAULT_ENV: ToolvanceEnv = {
  siteSlug: 'toolvance',
  origin: 'https://toolvance.tech',
  apiBase: '/api/v1',
  publisher: {
    name: 'Toolvance',
    country: { en: '[COUNTRY — TO SET]', fr: '[PAYS — À RENSEIGNER]' },
    email: 'contact@toolvance.tech',
  },
};

/** Replaces {{PUBLISHER_NAME}}, {{PUBLISHER_COUNTRY}} and {{CONTACT_EMAIL}} tokens. */
export function fillPublisher(text: string, env: ToolvanceEnv, lang: 'en' | 'fr'): string {
  return text
    .replaceAll('{{PUBLISHER_NAME}}', env.publisher.name)
    .replaceAll('{{PUBLISHER_COUNTRY}}', env.publisher.country[lang])
    .replaceAll('{{CONTACT_EMAIL}}', env.publisher.email);
}
