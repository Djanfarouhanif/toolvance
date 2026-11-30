import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { AnalyticsService } from '@toolvance/analytics';
import { Lang } from '@toolvance/content';
import { CopyButtonComponent, formatNumber } from '@toolvance/shared-ui';
import { analyzeText, formatDuration } from './text-stats';

const I18N = {
  en: {
    label: 'Your text',
    placeholder: 'Type or paste your text here…',
    words: 'Words',
    characters: 'Characters',
    noSpaces: 'Characters without spaces',
    sentences: 'Sentences',
    paragraphs: 'Paragraphs',
    lines: 'Lines',
    reading: 'Reading time',
    speaking: 'Speaking time',
    keywords: 'Top keywords',
    noKeywords: 'Keywords appear here once you type a few words.',
    clear: 'Clear',
    copy: 'Copy text',
    copied: 'Copied',
    note: 'Based on 230 words/min for reading and 150 words/min for speaking.',
  },
  fr: {
    label: 'Votre texte',
    placeholder: 'Tapez ou collez votre texte ici…',
    words: 'Mots',
    characters: 'Caractères',
    noSpaces: 'Caractères sans espaces',
    sentences: 'Phrases',
    paragraphs: 'Paragraphes',
    lines: 'Lignes',
    reading: 'Temps de lecture',
    speaking: 'Temps de parole',
    keywords: 'Mots les plus fréquents',
    noKeywords: 'Les mots-clés apparaissent dès que vous tapez quelques mots.',
    clear: 'Effacer',
    copy: 'Copier le texte',
    copied: 'Copié',
    note: 'Sur la base de 230 mots/min en lecture et 150 mots/min à l’oral.',
  },
};

@Component({
  selector: 'tv-word-counter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CopyButtonComponent],
  template: `
    <div class="tool tool--split">
      <div class="tool__main">
        <label class="field__label" for="wc-input">{{ t().label }}</label>
        <textarea id="wc-input" class="textarea textarea--xl" [placeholder]="t().placeholder" spellcheck="true"
                  [value]="text()" (input)="onInput($any($event.target).value)"></textarea>
        <div class="tool__actions">
          <tv-copy-button [text]="text()" [label]="t().copy" [copiedLabel]="t().copied"
                          (copied)="analytics.track('copy', 'word-counter', lang())" />
          <button type="button" class="btn btn--ghost btn--sm" [disabled]="!text()" (click)="text.set('')">
            {{ t().clear }}
          </button>
        </div>
      </div>
      <aside class="tool__side" aria-live="polite">
        <dl class="stats">
          <div class="stat stat--lead"><dt>{{ t().words }}</dt><dd>{{ n(stats().words) }}</dd></div>
          <div class="stat stat--lead"><dt>{{ t().characters }}</dt><dd>{{ n(stats().characters) }}</dd></div>
          <div class="stat"><dt>{{ t().noSpaces }}</dt><dd>{{ n(stats().charactersNoSpaces) }}</dd></div>
          <div class="stat"><dt>{{ t().sentences }}</dt><dd>{{ n(stats().sentences) }}</dd></div>
          <div class="stat"><dt>{{ t().paragraphs }}</dt><dd>{{ n(stats().paragraphs) }}</dd></div>
          <div class="stat"><dt>{{ t().lines }}</dt><dd>{{ n(stats().lines) }}</dd></div>
          <div class="stat"><dt>{{ t().reading }}</dt><dd>{{ duration(stats().readingMinutes) }}</dd></div>
          <div class="stat"><dt>{{ t().speaking }}</dt><dd>{{ duration(stats().speakingMinutes) }}</dd></div>
        </dl>
        <p class="hint">{{ t().note }}</p>
        <h3 class="tool__subtitle">{{ t().keywords }}</h3>
        @if (stats().keywords.length) {
          <ol class="keywords">
            @for (k of stats().keywords; track k.word) {
              <li><span>{{ k.word }}</span><span>{{ k.count }} · {{ n(k.percent, 1) }} %</span></li>
            }
          </ol>
        } @else {
          <p class="hint">{{ t().noKeywords }}</p>
        }
      </aside>
    </div>
  `,
})
export class WordCounterComponent {
  readonly lang = input.required<Lang>();
  protected readonly analytics = inject(AnalyticsService);
  protected readonly t = computed(() => I18N[this.lang()]);
  protected readonly text = signal('');
  protected readonly stats = computed(() => analyzeText(this.text(), this.lang()));

  protected onInput(value: string): void {
    this.text.set(value);
    if (value.length > 20) this.analytics.track('tool_used', 'word-counter', this.lang());
  }

  protected n(value: number, digits = 0): string {
    return formatNumber(value, this.lang(), digits);
  }

  protected duration(minutes: number): string {
    return formatDuration(minutes);
  }
}
