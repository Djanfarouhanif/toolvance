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
const CHART = { w: 600, h: 150, top: 14, bottom: 6 };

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

  protected readonly chart = computed(() => {
    const pts = this.series();
    if (pts.length < 2) return null;
    const max = Math.max(1, ...pts.map((p) => p.count));
    const span = CHART.h - CHART.top - CHART.bottom;
    const xy = pts.map((p, i) => ({
      x: (i / (pts.length - 1)) * CHART.w,
      y: CHART.top + span - (p.count / max) * span,
    }));
    const line = xy.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    return { line, area: `${line} L${CHART.w} ${CHART.h} L0 ${CHART.h} Z`, xy, max, w: CHART.w, h: CHART.h };
  });

  protected readonly tip = computed(() => {
    const i = this.hover();
    const c = this.chart();
    const pts = this.series();
    if (i === null || !c || !pts[i]) return null;
    return { ...pts[i], left: (c.xy[i].x / c.w) * 100, top: (c.xy[i].y / c.h) * 100 };
  });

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
  protected readonly rowsTotal = computed(() => this.rows().reduce((n, r) => n + r.count, 0) || 1);
  protected readonly rowsMax = computed(() => Math.max(1, ...this.rows().map((r) => r.count)));
  protected readonly unhandled = computed(() => this.summary()?.unhandled_messages ?? this.messages().length);

  constructor() {
    effect(() => {
      if (!this.api.token()) return;
      const tab = this.tab();
      this.reload();
      this.error.set('');
      if (tab === 'overview') this.api.analytics(this.days()).subscribe({ next: (s) => this.summary.set(s), error: (e) => this.fail(e) });
      if (tab === 'tools') this.api.tools().subscribe({ next: (p) => this.tools.set(p.results), error: (e) => this.fail(e) });
      if (tab === 'messages') this.api.messages(false).subscribe({ next: (p) => this.messages.set(p.results), error: (e) => this.fail(e) });
    });
  }

  protected refresh(): void {
    this.reload.update((n) => n + 1);
  }

  protected onChartMove(event: PointerEvent): void {
    const pts = this.series();
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    if (!pts.length || !box.width) return;
    const ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    this.hover.set(Math.round(ratio * (pts.length - 1)));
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
