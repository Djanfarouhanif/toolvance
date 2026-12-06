import { GUIDE_IDS, GUIDE_INDEX, GuideId, Lang, ToolId } from '@toolvance/content';
import { TOOL_IDS } from './tools';

export const LANGS: readonly Lang[] = ['en', 'fr'];

export type StaticPage = 'home' | 'guides' | 'blog' | 'skills' | 'recommended' | 'about' | 'contact' | 'privacy' | 'terms' | 'faq';
export type PageKey = StaticPage | ToolId | `guide:${GuideId}`;

/** Localized URL segment of every page. Changing one breaks indexed URLs: add a redirect. */
const SEGMENTS: Record<StaticPage | ToolId, Record<Lang, string>> = {
  home: { en: '', fr: '' },
  guides: { en: 'guides', fr: 'guides' },
  blog: { en: 'blog', fr: 'blog' },
  skills: { en: 'claude-skills', fr: 'skills-claude' },
  recommended: { en: 'recommended-tools', fr: 'outils-recommandes' },
  about: { en: 'about', fr: 'a-propos' },
  contact: { en: 'contact', fr: 'contact' },
  privacy: { en: 'privacy', fr: 'confidentialite' },
  terms: { en: 'terms', fr: 'conditions-utilisation' },
  faq: { en: 'faq', fr: 'faq' },
  'word-counter': { en: 'word-counter', fr: 'compteur-de-mots' },
  'password-generator': { en: 'password-generator', fr: 'generateur-mot-de-passe' },
  'json-formatter': { en: 'json-formatter', fr: 'formateur-json' },
  'qr-code-generator': { en: 'qr-code-generator', fr: 'generateur-qr-code' },
  'image-compressor': { en: 'image-compressor', fr: 'compresseur-image' },
  'skill-validator': { en: 'claude-skill-validator', fr: 'validateur-skill-claude' },
  'invoice-generator': { en: 'invoice-generator', fr: 'generateur-facture' },
  'merge-pdf': { en: 'merge-pdf', fr: 'fusionner-pdf' },
  'split-pdf': { en: 'split-pdf', fr: 'diviser-pdf' },
  'rotate-pdf': { en: 'rotate-pdf', fr: 'pivoter-pdf' },
  'image-to-pdf': { en: 'image-to-pdf', fr: 'image-en-pdf' },
  'video-cutter': { en: 'video-cutter', fr: 'couper-video' },
  'video-compressor': { en: 'video-compressor', fr: 'compresser-video' },
  'video-to-gif': { en: 'video-to-gif', fr: 'video-en-gif' },
  'mute-video': { en: 'remove-audio-from-video', fr: 'supprimer-son-video' },
  'extract-audio': { en: 'extract-audio-from-video', fr: 'extraire-audio-video' },
};

/** Route path (without leading slash) of a page in a language, e.g. "fr/compteur-de-mots". */
export function routePath(page: PageKey, lang: Lang): string {
  if (page.startsWith('guide:')) {
    const id = page.slice('guide:'.length) as GuideId;
    return `${lang}/guides/${GUIDE_INDEX[id][lang].slug}`;
  }
  const segment = SEGMENTS[page as StaticPage | ToolId][lang];
  return segment ? `${lang}/${segment}` : lang;
}

/** Absolute URL path, e.g. "/fr/compteur-de-mots". */
export function pageUrl(page: PageKey, lang: Lang): string {
  return '/' + routePath(page, lang);
}

export const ALL_PAGES: PageKey[] = [
  'home',
  ...TOOL_IDS,
  'skills',
  'guides',
  ...GUIDE_IDS.map((id) => `guide:${id}` as PageKey),
  'blog',
  'recommended',
  'about',
  'contact',
  'faq',
  'privacy',
  'terms',
];

export function isLang(value: unknown): value is Lang {
  return value === 'en' || value === 'fr';
}

/** Pages whose content comes from the API: rendered on request, not prerendered. */
export const DYNAMIC_PAGES: PageKey[] = ['blog', 'skills', 'recommended'];

/** URL of a blog post (slugs differ per language). */
export function blogPostUrl(lang: Lang, slug: string): string {
  return `${pageUrl('blog', lang)}/${slug}`;
}

/** URL of a skill page (the skill name is the slug in both languages). */
export function skillUrl(lang: Lang, slug: string): string {
  return `${pageUrl('skills', lang)}/${slug}`;
}
