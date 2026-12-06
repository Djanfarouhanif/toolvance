// Shared content schema for Toolvance (frontend/libs/content/src/lib/types.ts)
// All strings are PLAIN TEXT (no HTML, no Markdown). They are rendered with Angular
// interpolation, so markup would show literally.

export type Lang = 'en' | 'fr';

export type ToolId =
  | 'word-counter'
  | 'password-generator'
  | 'json-formatter'
  | 'qr-code-generator'
  | 'image-compressor'
  | 'skill-validator'
  | 'invoice-generator'
  | 'merge-pdf'
  | 'split-pdf'
  | 'rotate-pdf'
  | 'image-to-pdf'
  | 'video-cutter'
  | 'video-compressor'
  | 'video-to-gif'
  | 'mute-video'
  | 'extract-audio';

export interface Faq {
  q: string;
  a: string;
}

export interface Section {
  /** Rendered as <h2>. */
  heading: string;
  paragraphs?: string[];
  /** Optional bullet list rendered after paragraphs. */
  list?: string[];
  /** Render `list` as a numbered list (steps). */
  ordered?: boolean;
}

export interface ToolContent {
  /** H1 shown above the tool. */
  title: string;
  /** <title>, max ~60 chars, should end with " | Toolvance". */
  metaTitle: string;
  /** Meta description, 140-160 chars, unique. */
  metaDescription: string;
  /** One sentence displayed under the H1. */
  tagline: string;
  /** Editorial content displayed BELOW the working tool. */
  sections: Section[];
  faq: Faq[];
}

export interface GuideContent {
  /** URL slug in this language (kebab-case, ascii). */
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** ISO date */
  publishedAt: string;
  /** Short summary shown in guide listings (1-2 sentences). */
  summary: string;
  intro: string[];
  sections: Section[];
  /** Tool this guide links to at the end. */
  relatedTool: ToolId;
}

export interface PageContent {
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  sections: Section[];
}
