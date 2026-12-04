import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe, PercentPipe } from '@angular/common';
import { AdminTool, AnalyticsSummary, ApiService, ContactMessage } from './api.service';
import { AdminIcon } from './icon';

type Tab = 'overview' | 'tools' | 'messages';
type Ranking = 'pages' | 'tools' | 'skills' | 'countries' | 'languages';

interface Row {
  label: string;
  sub?: string;
  count: number;
}

const PERIODS = [
  { days: 7, label: '7D' },
  { days: 30, label: '30D' },
  { days: 90, label: '90D' },
  { days: 365, label: '1Y' },
];
const RANKINGS: { id: Ranking; label: string }[] = [
  { id: 'pages', label: 'Top pages' },
  { id: 'tools', label: 'Top tools' },
  { id: 'skills', label: 'Skill downloads' },
  { id: 'countries', label: 'Countries' },
  { id: 'languages', label: 'Languages' },
];
const THEME_KEY = 'tv-admin-theme';
type Theme = 'light' | 'dark';

@Component({
  selector: 'tva-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DecimalPipe, DatePipe, PercentPipe, AdminIcon],
  templateUrl: './app.html',
})
export class App {
  protected readonly api = inject(ApiService);
  protected readonly periods = PERIODS;
  protected readonly rankings = RANKINGS;
  protected readonly nav: { id: Tab; icon: string; label: string }[] = [
    { id: 'overview', icon: 'grid', label: 'Overview' },
    { id: 'tools', icon: 'tools', label: 'Tools' },
    { id: 'messages', icon: 'mail', label: 'Messages' },
  ];
  protected readonly titles: Record<Tab, string> = { overview: 'Overview', tools: 'Tools', messages: 'Messages' };

  protected readonly tab = signal<Tab>('overview');
  protected readonly username = signal('');
  protected readonly password = signal('');
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly days = signal(30);
  protected readonly ranking = signal<Ranking>('pages');
  protected readonly summary = signal<AnalyticsSummary | null>(null);
  protected readonly tools = signal<AdminTool[]>([]);
  protected readonly messages = signal<ContactMessage[]>([]);
  protected readonly hover = signal<number | null>(null);
  protected readonly theme = signal<Theme>(localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light');
  private readonly reload = signal(0);

  /** One point per calendar day of the period, days without events count as zero. */
  protected readonly series = computed(() => {
    const s = this.summary();
    if (!s) return [];
    const counts = new Map(s.by_day.map((d) => [d.date, d.count]));
    const out: { date: string; count: number }[] = [];
    const day = new Date(`${s.since}T00:00:00Z`);
    for (let i = 0; i < s.days; i++) {
      const key = day.toISOString().slice(0, 10);
      out.push({ date: key, count: counts.get(key) ?? 0 });
      day.setUTCDate(day.getUTCDate() + 1);
    }
    return out;
  });

  /** Daily bars of the traffic panel, height relative to the busiest day. */
  protected readonly bars = computed(() => {
    const pts = this.series();
    const max = Math.max(1, ...pts.map((p) => p.count));
    return { max, items: pts.map((p) => ({ ...p, height: p.count ? Math.max(6, (p.count / max) * 100) : 3 })) };
  });

  protected readonly tip = computed(() => {
    const i = this.hover();
    const pts = this.series();
    return i === null || !pts[i] ? null : pts[i];
  });

  /** The last seven days of the period, for the calendar strip. */
  protected readonly week = computed(() => {
    const pts = this.series().slice(-7);
    const last = pts.length - 1;
    return pts.map((p, i) => {
      const d = new Date(`${p.date}T00:00:00Z`);
      return {
        ...p,
        weekday: d.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }),
        day: d.getUTCDate(),
        today: i === last,
      };
    });
  });
  protected readonly month = computed(() => {
    const last = this.series().at(-1)?.date;
    const d = last ? new Date(`${last}T00:00:00Z`) : new Date();
    return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  });
  protected readonly weekTotal = computed(() => this.week().reduce((n, d) => n + d.count, 0));

  protected readonly rows = computed<Row[]>(() => {
    const s = this.summary();
    if (!s) return [];
    switch (this.ranking()) {
      case 'pages':
        return s.top_pages.map((r) => ({ label: r.page, count: r.count }));
      case 'tools':
        return s.by_tool.map((r) => ({ label: r.tool, count: r.count }));
      case 'skills':
        return s.skills.top.map((r) => ({ label: r.name, sub: r.slug, count: r.downloads }));
      case 'countries':
        return s.by_country.map((r) => ({ label: r.country, count: r.count }));
      case 'languages':
        return s.by_language.map((r) => ({ label: r.language || '—', count: r.count }));
    }
  });
  protected readonly rankingLabel = computed(() => ({ pages: 'pages', tools: 'tools', skills: 'skills', countries: 'countries', languages: 'languages' })[this.ranking()]);
  protected readonly rowsTotal = computed(() => this.rows().reduce((n, r) => n + r.count, 0) || 1);
  protected readonly rowsMax = computed(() => Math.max(1, ...this.rows().map((r) => r.count)));
  protected readonly unhandled = computed(() => this.summary()?.unhandled_messages ?? this.messages().length);

  constructor() {
    effect(() => {
      if (!this.api.token()) return;
      const tab = this.tab();
      this.reload();
      this.error.set('');
      if (tab === 'overview') {
        this.api.analytics(this.days()).subscribe({ next: (s) => this.summary.set(s), error: (e) => this.fail(e) });
        this.api.messages(false).subscribe({ next: (p) => this.messages.set(p.results), error: (e) => this.fail(e) });
      }
      if (tab === 'tools') this.api.tools().subscribe({ next: (p) => this.tools.set(p.results), error: (e) => this.fail(e) });
      if (tab === 'messages') this.api.messages(false).subscribe({ next: (p) => this.messages.set(p.results), error: (e) => this.fail(e) });
    });
    effect(() => {
      const theme = this.theme();
      document.documentElement.dataset['theme'] = theme;
      localStorage.setItem(THEME_KEY, theme);
    });
  }

  protected refresh(): void {
    this.reload.update((n) => n + 1);
  }

  protected login(event: Event): void {
    event.preventDefault();
    this.busy.set(true);
    this.error.set('');
    this.api.login(this.username(), this.password()).subscribe({
      next: () => {
        this.busy.set(false);
        this.password.set('');
      },
      error: (e: HttpErrorResponse) => {
        this.busy.set(false);
        this.error.set(e.status === 403 ? 'This account is not a staff account.' : e.status === 429 ? 'Too many attempts, try later.' : 'Invalid credentials.');
      },
    });
  }

  protected toggle(tool: AdminTool, enabled: boolean): void {
    this.api.setToolEnabled(tool.id, enabled).subscribe({
      next: (t) => this.tools.update((list) => list.map((x) => (x.id === t.id ? t : x))),
      error: (e) => this.fail(e),
    });
  }

  protected handle(message: ContactMessage): void {
    this.api.markHandled(message.id).subscribe({
      next: () => {
        this.messages.update((list) => list.filter((m) => m.id !== message.id));
        this.summary.update((s) => (s ? { ...s, unhandled_messages: Math.max(0, s.unhandled_messages - 1) } : s));
      },
      error: (e) => this.fail(e),
    });
  }

  private fail(e: HttpErrorResponse): void {
    if (e.status === 401 || e.status === 403) {
      this.api.clear();
      this.error.set('Session expired, please sign in again.');
    } else {
      this.error.set(`Request failed (${e.status || 'network'}).`);
    }
  }
}
