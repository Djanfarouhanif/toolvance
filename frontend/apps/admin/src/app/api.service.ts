import { HttpClient, HttpInterceptorFn } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { resolveApiBase } from '@toolvance/core';
import { Observable, tap } from 'rxjs';

// admin.toolvance.tech -> https://api.toolvance.tech/api/v1/admin ; localhost -> /api/v1/admin (dev proxy)
const API = `${resolveApiBase(globalThis.location?.hostname)}/admin`;
const TOKEN_KEY = 'tv-admin-token';
const USER_KEY = 'tv-admin-user';

export interface Count {
  count: number;
}
export interface AnalyticsSummary {
  since: string;
  days: number;
  totals: Record<'page_view' | 'tool_used' | 'download' | 'copy' | 'tool_error', number>;
  by_day: ({ date: string } & Count)[];
  by_tool: ({ tool: string } & Count)[];
  by_language: ({ language: string } & Count)[];
  by_country: ({ country: string } & Count)[];
  top_pages: ({ page: string } & Count)[];
  /** All-time counters: skill downloads have no per-day history. */
  skills: { published: number; downloads: number; top: { slug: string; name: string; downloads: number }[] };
  unhandled_messages: number;
}
export interface AdminSite {
  id: number;
  name: string;
  slug: string;
  domain: string;
  status: 'draft' | 'active' | 'paused' | 'archived';
  default_language: string;
  tools_count: number;
}
export interface AdminTool {
  id: number;
  site: number;
  name: string;
  slug: string;
  category: string;
  enabled: boolean;
  processing: string;
}
export interface ContactMessage {
  id: number;
  site: string | null;
  name: string;
  email: string;
  topic: string;
  message: string;
  language: string;
  handled: boolean;
  created_at: string;
}
interface Page<T> {
  results: T[];
  count: number;
}

/** Token kept in sessionStorage only: closing the tab logs out. */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  readonly token = signal<string | null>(sessionStorage.getItem(TOKEN_KEY));
  readonly user = signal<string>(sessionStorage.getItem(USER_KEY) ?? '');

  login(username: string, password: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${API}/auth/token/`, { username, password }).pipe(
      tap(({ token }) => {
        sessionStorage.setItem(TOKEN_KEY, token);
        sessionStorage.setItem(USER_KEY, username);
        this.user.set(username);
        this.token.set(token);
      }),
    );
  }

  logout(): void {
    this.http.post(`${API}/auth/logout/`, {}).subscribe({ error: () => undefined });
    this.clear();
  }

  clear(): void {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);
    this.token.set(null);
  }

  analytics(days: number, site?: string): Observable<AnalyticsSummary> {
    const params: Record<string, string> = { days: String(days) };
    if (site) params['site'] = site;
    return this.http.get<AnalyticsSummary>(`${API}/analytics/`, { params });
  }

  sites(): Observable<Page<AdminSite>> {
    return this.http.get<Page<AdminSite>>(`${API}/sites/`);
  }

  tools(): Observable<Page<AdminTool>> {
    return this.http.get<Page<AdminTool>>(`${API}/tools/`, { params: { limit: '200' } });
  }

  setToolEnabled(id: number, enabled: boolean): Observable<AdminTool> {
    return this.http.patch<AdminTool>(`${API}/tools/${id}/`, { enabled });
  }

  messages(handled: boolean): Observable<Page<ContactMessage>> {
    return this.http.get<Page<ContactMessage>>(`${API}/contact-messages/`, { params: { handled: String(handled) } });
  }

  markHandled(id: number): Observable<ContactMessage> {
    return this.http.patch<ContactMessage>(`${API}/contact-messages/${id}/`, { handled: true });
  }
}

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(ApiService).token();
  return next(token && req.url.startsWith(API) ? req.clone({ setHeaders: { Authorization: `Token ${token}` } }) : req);
};
