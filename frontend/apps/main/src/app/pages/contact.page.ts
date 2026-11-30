import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lang } from '@toolvance/content';
import { contactPage } from '@toolvance/content/pages';
import { TOOLVANCE_ENV, fillPublisher, pageUrl } from '@toolvance/core';
import { ui } from '@toolvance/i18n';
import { SeoService } from '@toolvance/seo';
import { ContentSectionsComponent } from '@toolvance/shared-ui';

type Topic = 'bug' | 'suggestion' | 'translation' | 'privacy' | 'partnership' | 'other';
type Field = 'name' | 'email' | 'message' | 'consent';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

@Component({
  selector: 'tv-contact-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ContentSectionsComponent],
  template: `
    <section class="band band--flush">
      <div class="container band__grid">
        <div>
          <h1 class="display display--lg">{{ content().title }}</h1>
          @for (p of content().intro; track $index) {
            <p class="lead">{{ p }}</p>
          }
          <div class="prose">
            <tv-content-sections [sections]="content().sections" />
          </div>
        </div>
        <div class="card">
          @if (sent()) {
            <p class="alert alert--ok" role="status">{{ t().contact.success }}</p>
          } @else {
            <form novalidate (submit)="submit($event)">
              <div class="field">
                <label class="field__label" for="c-name">{{ t().contact.name }}</label>
                <input id="c-name" class="input input--filled" autocomplete="name" maxlength="100" [value]="name()"
                       [attr.aria-invalid]="!!errors()['name']" [attr.aria-describedby]="errors()['name'] ? 'c-name-err' : null"
                       (input)="name.set($any($event.target).value)" />
                @if (errors()['name']) { <p id="c-name-err" class="field__error">{{ t().contact.errors.name }}</p> }
              </div>
              <div class="field">
                <label class="field__label" for="c-email">{{ t().contact.email }}</label>
                <input id="c-email" class="input input--filled" type="email" autocomplete="email" maxlength="254" [value]="email()"
                       [attr.aria-invalid]="!!errors()['email']" [attr.aria-describedby]="errors()['email'] ? 'c-email-err' : null"
                       (input)="email.set($any($event.target).value)" />
                @if (errors()['email']) { <p id="c-email-err" class="field__error">{{ t().contact.errors.email }}</p> }
              </div>
              <div class="field">
                <label class="field__label" for="c-topic">{{ t().contact.topic }}</label>
                <select id="c-topic" class="input input--filled" [value]="topic()" (change)="topic.set($any($event.target).value)">
                  @for (key of topics; track key) {
                    <option [value]="key">{{ t().contact.topics[key] }}</option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field__label" for="c-message">{{ t().contact.message }}</label>
                <textarea id="c-message" class="textarea input--filled" rows="6" maxlength="5000" [value]="message()"
                          [attr.aria-invalid]="!!errors()['message']" (input)="message.set($any($event.target).value)"></textarea>
                @if (errors()['message']) { <p class="field__error">{{ t().contact.errors.message }}</p> }
              </div>
              <!-- Honeypot: hidden from people, often filled by bots. -->
              <div class="hp" aria-hidden="true">
                <label for="c-website">Website</label>
                <input id="c-website" tabindex="-1" autocomplete="off" [value]="website()" (input)="website.set($any($event.target).value)" />
              </div>
              <label class="check">
                <input type="checkbox" [checked]="consent()" (change)="consent.set($any($event.target).checked)" />
                <span>{{ t().contact.consent }} <a [routerLink]="privacyUrl()">→</a></span>
              </label>
              @if (errors()['consent']) { <p class="field__error">{{ t().contact.errors.consent }}</p> }
              @if (failure()) { <p class="alert alert--error" role="alert">{{ failure() }}</p> }
              <button type="submit" class="btn btn--block" [disabled]="sending()">
                {{ sending() ? t().contact.sending : t().contact.send }}
              </button>
            </form>
          }
        </div>
      </div>
    </section>
  `,
})
export class ContactPage {
  readonly lang = input.required<Lang>();
  private readonly http = inject(HttpClient);
  private readonly seo = inject(SeoService);
  private readonly env = inject(TOOLVANCE_ENV);

  protected readonly t = computed(() => ui(this.lang()));
  protected readonly privacyUrl = computed(() => pageUrl('privacy', this.lang()));
  protected readonly content = computed(() => {
    const lang = this.lang();
    const raw = contactPage[lang];
    const fill = (s: string) => fillPublisher(s, this.env, lang);
    return {
      ...raw,
      intro: raw.intro.map(fill),
      sections: raw.sections.map((s) => ({ ...s, paragraphs: s.paragraphs?.map(fill), list: s.list?.map(fill) })),
    };
  });
  protected readonly topics: Topic[] = ['bug', 'suggestion', 'translation', 'privacy', 'partnership', 'other'];

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly topic = signal<Topic>('bug');
  protected readonly message = signal('');
  protected readonly website = signal('');
  protected readonly consent = signal(false);
  protected readonly errors = signal<Partial<Record<Field, boolean>>>({});
  protected readonly sending = signal(false);
  protected readonly sent = signal(false);
  protected readonly failure = signal('');

  constructor() {
    effect(() => {
      const c = this.content();
      this.seo.update({ page: 'contact', lang: this.lang(), title: c.metaTitle, description: c.metaDescription });
    });
  }

  protected submit(event: Event): void {
    event.preventDefault();
    const errors: Partial<Record<Field, boolean>> = {
      name: this.name().trim().length < 2,
      email: !EMAIL_RE.test(this.email().trim()),
      message: this.message().trim().length < 10,
      consent: !this.consent(),
    };
    this.errors.set(errors);
    if (Object.values(errors).some(Boolean)) return;

    this.sending.set(true);
    this.failure.set('');
    this.http
      .post(`${this.env.apiBase}/contact/`, {
        site: this.env.siteSlug,
        name: this.name().trim(),
        email: this.email().trim(),
        topic: this.topic(),
        message: this.message().trim(),
        language: this.lang(),
        website: this.website(),
      })
      .subscribe({
        next: () => {
          this.sending.set(false);
          this.sent.set(true);
        },
        error: (e: HttpErrorResponse) => {
          this.sending.set(false);
          this.failure.set(e.status === 429 ? this.t().contact.rateLimited : this.t().contact.error);
        },
      });
  }
}
