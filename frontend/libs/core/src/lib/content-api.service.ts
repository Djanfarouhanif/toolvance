import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Lang } from '@toolvance/content';
import { Observable } from 'rxjs';
import { TOOLVANCE_ENV } from './env';

export interface PostSummary {
  slug: string;
  title: string;
  excerpt: string;
  published_at: string | null;
  updated_at: string;
  reading_minutes: number;
  cover_url: string;
  cover_alt: string;
  tags: string[];
  author: string;
}

export interface PostDetail extends PostSummary {
  language: Lang;
  body_html: string;
  meta_title: string;
  meta_description: string;
  alternates: Partial<Record<Lang, string>>;
}

export interface SkillSummary {
  slug: string;
  name: string;
  title: string;
  summary: string;
  language: Lang;
  category: string;
  downloads: number;
  archive_size: number;
  file_count: number;
  has_scripts: boolean;
  published_at: string | null;
  updated_at: string;
}

export interface SkillFinding {
  level: 'warning' | 'info' | 'error';
  code: string;
  message: string;
}

export interface SkillDetail extends SkillSummary {
  description: string;
  license: string;
  author: string;
  source_url: string;
  frontmatter: Record<string, unknown>;
  skill_md: string;
  skill_md_html: string;
  body_html: string;
  meta_title: string;
  meta_description: string;
  files: { path: string; size: number }[];
  uncompressed_size: number;
  sha256: string;
  network_access: boolean;
  findings: SkillFinding[];
  translated: boolean;
}

/** A partner offer on the Recommended tools page. */
export interface OfferSummary {
  slug: string;
  partner: string;
  title: string;
  description: string;
  perk: string;
  code: string;
  cta: string;
  ends_at: string | null;
  /** Tracked redirect, relative to the API base. */
  go_path: string;
}

/** Blog, skills library and offers (content managed in the Django admin). */
@Injectable({ providedIn: 'root' })
export class ContentApiService {
  private readonly http = inject(HttpClient);
  private readonly env = inject(TOOLVANCE_ENV);

  posts(lang: Lang, limit = 20, offset = 0): Observable<{ count: number; results: PostSummary[] }> {
    return this.http.get<{ count: number; results: PostSummary[] }>(`${this.env.apiBase}/blog/posts/`, {
      params: { lang, limit, offset },
    });
  }

  post(slug: string, lang: Lang): Observable<PostDetail> {
    return this.http.get<PostDetail>(`${this.env.apiBase}/blog/posts/${encodeURIComponent(slug)}/`, { params: { lang } });
  }

  skills(lang: Lang): Observable<SkillSummary[]> {
    return this.http.get<SkillSummary[]>(`${this.env.apiBase}/skills/`, { params: { lang } });
  }

  skill(slug: string, lang: Lang): Observable<SkillDetail> {
    return this.http.get<SkillDetail>(`${this.env.apiBase}/skills/${encodeURIComponent(slug)}/`, { params: { lang } });
  }

  offers(lang: Lang): Observable<OfferSummary[]> {
    return this.http.get<OfferSummary[]>(`${this.env.apiBase}/offers/`, { params: { lang } });
  }

  /** Public URL of an offer's tracked redirect (counts the click, then goes to the partner). */
  offerUrl(goPath: string): string {
    return `${this.env.publicApiBase ?? this.env.apiBase}${goPath}`;
  }

  /** Direct download URL (the API counts it and sends the .zip as an attachment). */
  downloadUrl(slug: string): string {
    return `${this.env.publicApiBase ?? this.env.apiBase}/skills/${encodeURIComponent(slug)}/download/`;
  }
}
