import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { AdminTool, AnalyticsSummary, ApiService, ContactMessage } from './api.service';

type Tab = 'overview' | 'tools' | 'messages';

@Component({
  selector: 'tva-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DecimalPipe, DatePipe],
  template: `
    @if (!api.token()) {
      <main class="login">
        <form class="panel" (submit)="login($event)">
          <h1>Toolvance <span>admin</span></h1>
          <label>Username <input name="username" autocomplete="username" [value]="username()" (input)="username.set($any($event.target).value)" /></label>
          <label>Password <input name="password" type="password" autocomplete="current-password" [value]="password()" (input)="password.set($any($event.target).value)" /></label>
          @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
          <button class="btn" type="submit" [disabled]="busy()">Sign in</button>
          <p class="muted">Staff accounts only. Create one with <code>python manage.py createsuperuser</code>.</p>
        </form>
      </main>
    } @else {
      <header class="bar">
        <strong>Toolvance admin</strong>
        <nav>
          @for (t of tabs; track t) {
            <button type="button" [class.active]="tab() === t" (click)="tab.set(t)">{{ t }}</button>
          }
        </nav>
        <a href="/django-admin/" target="_blank" rel="noopener">Django admin ↗</a>
        <button type="button" class="link" (click)="api.logout()">Sign out</button>
      </header>
      <main class="wrap">
        @if (error()) { <p class="error" role="alert">{{ error() }}</p> }

        @switch (tab()) {
          @case ('overview') {
            <div class="row">
              <h1>Performance</h1>
              <select [value]="days()" (change)="days.set(+$any($event.target).value)" aria-label="Period">
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
                <option value="365">Last 12 months</option>
              </select>
            </div>
            @if (summary(); as s) {
              <section class="kpis">
                <div><span>Page views</span><strong>{{ s.totals.page_view | number }}</strong></div>
                <div><span>Tool uses</span><strong>{{ s.totals.tool_used | number }}</strong></div>
                <div><span>Downloads</span><strong>{{ s.totals.download | number }}</strong></div>
                <div><span>Copies</span><strong>{{ s.totals.copy | number }}</strong></div>
                <div><span>Tool errors</span><strong>{{ s.totals.tool_error | number }}</strong></div>
              </section>

              <section class="panel">
                <h2>Events per day</h2>
                @if (s.by_day.length) {
                  <div class="bars" role="img" [attr.aria-label]="'Events per day since ' + s.since">
                    @for (d of s.by_day; track d.date) {
                      <div class="bar-col" [title]="d.date + ': ' + d.count">
                        <span [style.height.%]="(d.count / maxDay()) * 100"></span>
                      </div>
                    }
                  </div>
                  <p class="muted">{{ s.by_day[0].date }} → {{ s.by_day[s.by_day.length - 1].date }} · max {{ maxDay() | number }}</p>
                } @else {
                  <p class="muted">No data for this period yet.</p>
                }
              </section>

              <div class="grid">
                <section class="panel">
                  <h2>By tool</h2>
                  <table>
                    @for (r of s.by_tool; track r.tool) { <tr><td>{{ r.tool }}</td><td>{{ r.count | number }}</td></tr> }
                  </table>
                </section>
                <section class="panel">
                  <h2>By language</h2>
                  <table>
                    @for (r of s.by_language; track r.language) { <tr><td>{{ r.language }}</td><td>{{ r.count | number }}</td></tr> }
                  </table>
                  <h2>Top countries</h2>
                  <table>
                    @for (r of s.by_country; track r.country) { <tr><td>{{ r.country }}</td><td>{{ r.count | number }}</td></tr> }
                  </table>
                </section>
                <section class="panel wide">
                  <h2>Top pages</h2>
                  <table>
                    @for (r of s.top_pages; track r.page) { <tr><td><code>{{ r.page }}</code></td><td>{{ r.count | number }}</td></tr> }
                  </table>
                </section>
              </div>
            }
          }
          @case ('tools') {
            <h1>Tools</h1>
            <p class="muted">Disabling a tool removes it from the public API immediately (cache is invalidated).</p>
            <table class="panel">
              <tr><th>Tool</th><th>Category</th><th>Processing</th><th>Enabled</th></tr>
              @for (t of tools(); track t.id) {
                <tr>
                  <td><strong>{{ t.name }}</strong><br /><code>{{ t.slug }}</code></td>
                  <td>{{ t.category }}</td>
                  <td>{{ t.processing }}</td>
                  <td><input type="checkbox" [checked]="t.enabled" [attr.aria-label]="'Enable ' + t.name" (change)="toggle(t, $any($event.target).checked)" /></td>
                </tr>
              }
            </table>
          }
          @case ('messages') {
            <h1>Contact messages <small>(unhandled)</small></h1>
            @for (m of messages(); track m.id) {
              <article class="panel message">
                <p class="muted">{{ m.created_at | date: 'medium' }} · {{ m.topic }} · {{ m.language }}</p>
                <h3>{{ m.name }} — <a [href]="'mailto:' + m.email">{{ m.email }}</a></h3>
                <p class="body">{{ m.message }}</p>
                <button class="btn" type="button" (click)="handle(m)">Mark as handled</button>
              </article>
            } @empty {
              <p class="muted">Inbox zero.</p>
            }
          }
        }
      </main>
    }
  `,
  styles: `
    :host { display: block; }
  `,
})
export class App {
  protected readonly api = inject(ApiService);
  protected readonly tabs: Tab[] = ['overview', 'tools', 'messages'];
  protected readonly tab = signal<Tab>('overview');
  protected readonly username = signal('');
  protected readonly password = signal('');
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly days = signal(30);
  protected readonly summary = signal<AnalyticsSummary | null>(null);
  protected readonly tools = signal<AdminTool[]>([]);
  protected readonly messages = signal<ContactMessage[]>([]);
  protected readonly maxDay = computed(() => Math.max(1, ...(this.summary()?.by_day.map((d) => d.count) ?? [1])));

  constructor() {
    effect(() => {
      if (!this.api.token()) return;
      const tab = this.tab();
      this.error.set('');
      if (tab === 'overview') this.api.analytics(this.days()).subscribe({ next: (s) => this.summary.set(s), error: (e) => this.fail(e) });
      if (tab === 'tools') this.api.tools().subscribe({ next: (p) => this.tools.set(p.results), error: (e) => this.fail(e) });
      if (tab === 'messages') this.api.messages(false).subscribe({ next: (p) => this.messages.set(p.results), error: (e) => this.fail(e) });
    });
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
      next: () => this.messages.update((list) => list.filter((m) => m.id !== message.id)),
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
