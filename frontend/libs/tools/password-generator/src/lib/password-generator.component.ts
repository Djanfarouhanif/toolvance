import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AdsenseService } from '@toolvance/adsense';
import { AnalyticsService } from '@toolvance/analytics';
import { Lang } from '@toolvance/content';
import { CopyButtonComponent, IconComponent, formatNumber } from '@toolvance/shared-ui';
import {
  MAX_COUNT,
  MAX_LENGTH,
  MIN_LENGTH,
  PasswordOptions,
  Strength,
  entropyBits,
  generatePassword,
  strengthOf,
} from './password';

const I18N = {
  en: {
    length: 'Length',
    count: 'How many',
    lower: 'Lowercase (a–z)',
    upper: 'Uppercase (A–Z)',
    digits: 'Digits (0–9)',
    symbols: 'Symbols (!@#…)',
    ambiguous: 'Exclude ambiguous characters (I, l, 1, O, 0…)',
    generate: 'Generate',
    copy: 'Copy',
    copied: 'Copied',
    copyPassword: 'Copy password',
    noSet: 'Select at least one character set.',
    entropy: 'bits of entropy',
    strength: {
      'very-weak': 'Very weak',
      weak: 'Weak',
      reasonable: 'Reasonable',
      strong: 'Strong',
      'very-strong': 'Very strong',
    } as Record<Strength, string>,
    local: 'Generated on your device with crypto.getRandomValues. Never sent, never stored.',
    unsupported: 'Your browser does not provide the Web Crypto API, so no password can be generated safely.',
  },
  fr: {
    length: 'Longueur',
    count: 'Nombre',
    lower: 'Minuscules (a–z)',
    upper: 'Majuscules (A–Z)',
    digits: 'Chiffres (0–9)',
    symbols: 'Symboles (!@#…)',
    ambiguous: 'Exclure les caractères ambigus (I, l, 1, O, 0…)',
    generate: 'Générer',
    copy: 'Copier',
    copied: 'Copié',
    copyPassword: 'Copier le mot de passe',
    noSet: 'Sélectionnez au moins un jeu de caractères.',
    entropy: "bits d'entropie",
    strength: {
      'very-weak': 'Très faible',
      weak: 'Faible',
      reasonable: 'Correct',
      strong: 'Fort',
      'very-strong': 'Très fort',
    } as Record<Strength, string>,
    local: "Généré sur votre appareil avec crypto.getRandomValues. Jamais envoyé, jamais enregistré.",
    unsupported: "Votre navigateur ne fournit pas l'API Web Crypto : aucun mot de passe ne peut être généré de façon sûre.",
  },
};

const SUPPRESS_REASON = 'password-visible';

@Component({
  selector: 'tv-password-generator',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CopyButtonComponent, IconComponent],
  template: `
    <div class="tool">
      @if (!supported()) {
        <p class="alert alert--error" role="alert">{{ t().unsupported }}</p>
      }
      <div class="tool__grid">
        <div class="field">
          <label class="field__label" for="pg-length">{{ t().length }} : <strong>{{ options().length }}</strong></label>
          <input id="pg-length" type="range" class="range" [min]="min" [max]="max" [value]="options().length"
                 (input)="set('length', +$any($event.target).value)" />
        </div>
        <div class="field field--narrow">
          <label class="field__label" for="pg-count">{{ t().count }}</label>
          <input id="pg-count" type="number" class="input" min="1" [max]="maxCount" [value]="count()"
                 (change)="setCount(+$any($event.target).value)" />
        </div>
      </div>
      <fieldset class="checks">
        <legend class="visually-hidden">Options</legend>
        @for (key of setKeys; track key) {
          <label class="check">
            <input type="checkbox" [checked]="options()[key]" (change)="set(key, $any($event.target).checked)" />
            <span>{{ t()[key] }}</span>
          </label>
        }
        <label class="check">
          <input type="checkbox" [checked]="options().excludeAmbiguous"
                 (change)="set('excludeAmbiguous', $any($event.target).checked)" />
          <span>{{ t().ambiguous }}</span>
        </label>
      </fieldset>

      <div class="strength" [attr.data-level]="strength()">
        <div class="strength__bar"><span [style.width.%]="strengthPercent()"></span></div>
        <p><strong>{{ t().strength[strength()] }}</strong> · {{ bits() }} {{ t().entropy }}</p>
      </div>

      @if (error()) {
        <p class="alert alert--error" role="alert">{{ error() }}</p>
      }

      <ul class="results" aria-live="polite">
        @for (pwd of passwords(); track $index) {
          <li class="result">
            <code class="result__value">{{ pwd }}</code>
            <tv-copy-button [text]="pwd" [label]="t().copy" [copiedLabel]="t().copied" [ariaLabel]="t().copyPassword"
                            (copied)="analytics.track('copy', 'password-generator', lang())" />
          </li>
        }
      </ul>
      <div class="tool__actions">
        <button type="button" class="btn" [disabled]="!supported()" (click)="generate()">
          <tv-icon name="refresh" [size]="18" /> {{ t().generate }}
        </button>
      </div>
      <p class="hint">{{ t().local }}</p>
    </div>
  `,
})
export class PasswordGeneratorComponent implements OnDestroy {
  readonly lang = input.required<Lang>();
  protected readonly analytics = inject(AnalyticsService);
  private readonly adsense = inject(AdsenseService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly min = MIN_LENGTH;
  protected readonly max = MAX_LENGTH;
  protected readonly maxCount = MAX_COUNT;
  protected readonly setKeys = ['lower', 'upper', 'digits', 'symbols'] as const;
  protected readonly t = computed(() => I18N[this.lang()]);
  protected readonly supported = signal(true);
  protected readonly options = signal<PasswordOptions>({
    length: 16,
    lower: true,
    upper: true,
    digits: true,
    symbols: true,
    excludeAmbiguous: false,
  });
  protected readonly count = signal(5);
  protected readonly passwords = signal<string[]>([]);
  protected readonly error = signal('');
  protected readonly bitsRaw = computed(() => entropyBits(this.options()));
  protected readonly bits = computed(() => formatNumber(this.bitsRaw(), this.lang()));
  protected readonly strength = computed(() => strengthOf(this.bitsRaw()));
  protected readonly strengthPercent = computed(() => Math.min(100, (this.bitsRaw() / 128) * 100));

  constructor() {
    // Ads are never shown next to freshly generated passwords.
    this.adsense.suppress(SUPPRESS_REASON);
    afterNextRender(() => {
      this.supported.set(!!globalThis.crypto?.getRandomValues);
      this.generate(false);
    });
  }

  protected set<K extends keyof PasswordOptions>(key: K, value: PasswordOptions[K]): void {
    this.options.update((o) => ({ ...o, [key]: value }));
    this.generate(false);
  }

  protected setCount(value: number): void {
    this.count.set(Math.min(MAX_COUNT, Math.max(1, Math.floor(value) || 1)));
    this.generate(false);
  }

  protected generate(track = true): void {
    if (!this.isBrowser || !this.supported()) return;
    try {
      this.passwords.set(Array.from({ length: this.count() }, () => generatePassword(this.options())));
      this.error.set('');
      if (track) this.analytics.track('tool_used', 'password-generator', this.lang());
    } catch {
      this.passwords.set([]);
      this.error.set(this.t().noSet);
    }
  }

  ngOnDestroy(): void {
    this.passwords.set([]);
    this.adsense.release(SUPPRESS_REASON);
  }
}
