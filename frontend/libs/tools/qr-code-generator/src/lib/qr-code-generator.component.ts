import { ChangeDetectionStrategy, Component, PLATFORM_ID, computed, effect, inject, input, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AnalyticsService } from '@toolvance/analytics';
import { Lang } from '@toolvance/content';
import { CopyButtonComponent, IconComponent, downloadBlob } from '@toolvance/shared-ui';
import {
  ContactData,
  ErrorLevel,
  QrType,
  WifiData,
  colorWarning,
  isLikelyUrl,
  normalizeUrl,
  vcardPayload,
  wifiPayload,
} from './qr-payload';

const I18N = {
  en: {
    types: { url: 'Link (URL)', text: 'Text', wifi: 'Wi-Fi', contact: 'Contact' } as Record<QrType, string>,
    url: 'Website address',
    urlHint: 'https:// is added automatically if missing.',
    urlInvalid: 'This does not look like a web address. It will be encoded as typed.',
    text: 'Text',
    ssid: 'Network name (SSID)',
    password: 'Password',
    security: 'Security',
    none: 'None (open network)',
    hidden: 'Hidden network',
    firstName: 'First name',
    lastName: 'Last name',
    organization: 'Organization',
    title: 'Job title',
    phone: 'Phone',
    email: 'Email',
    website: 'Website',
    style: 'Appearance',
    foreground: 'Foreground',
    background: 'Background',
    size: 'Size',
    margin: 'Margin (modules)',
    correction: 'Error correction',
    levels: { L: 'L — ~7%', M: 'M — ~15%', Q: 'Q — ~25%', H: 'H — ~30%' } as Record<ErrorLevel, string>,
    png: 'Download PNG',
    svg: 'Download SVG',
    copy: 'Copy content',
    copied: 'Copied',
    empty: 'Fill in the form to see your QR code.',
    tooLong: 'Too much data for a QR code. Shorten the content or lower the error correction level.',
    lowContrast: 'Low contrast: some phones may fail to scan this code. Use a dark color on a light background.',
    inverted: 'Light code on a dark background: several scanner apps do not read inverted codes.',
    preview: 'QR code preview',
    encoded: 'Encoded content',
  },
  fr: {
    types: { url: 'Lien (URL)', text: 'Texte', wifi: 'Wi-Fi', contact: 'Contact' } as Record<QrType, string>,
    url: 'Adresse du site',
    urlHint: 'https:// est ajouté automatiquement s’il manque.',
    urlInvalid: 'Cela ne ressemble pas à une adresse web. Elle sera encodée telle quelle.',
    text: 'Texte',
    ssid: 'Nom du réseau (SSID)',
    password: 'Mot de passe',
    security: 'Sécurité',
    none: 'Aucune (réseau ouvert)',
    hidden: 'Réseau masqué',
    firstName: 'Prénom',
    lastName: 'Nom',
    organization: 'Organisation',
    title: 'Fonction',
    phone: 'Téléphone',
    email: 'E-mail',
    website: 'Site web',
    style: 'Apparence',
    foreground: 'Couleur du code',
    background: 'Arrière-plan',
    size: 'Taille',
    margin: 'Marge (modules)',
    correction: "Correction d'erreur",
    levels: { L: 'L — ~7 %', M: 'M — ~15 %', Q: 'Q — ~25 %', H: 'H — ~30 %' } as Record<ErrorLevel, string>,
    png: 'Télécharger en PNG',
    svg: 'Télécharger en SVG',
    copy: 'Copier le contenu',
    copied: 'Copié',
    empty: 'Remplissez le formulaire pour voir votre QR code.',
    tooLong: "Trop de données pour un QR code. Raccourcissez le contenu ou baissez le niveau de correction d'erreur.",
    lowContrast: 'Contraste faible : certains téléphones risquent de ne pas lire ce code. Utilisez une couleur foncée sur fond clair.',
    inverted: 'Code clair sur fond foncé : plusieurs applications de lecture ne reconnaissent pas les codes inversés.',
    preview: 'Aperçu du QR code',
    encoded: 'Contenu encodé',
  },
};

type QrModule = typeof import('qrcode');

@Component({
  selector: 'tv-qr-code-generator',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CopyButtonComponent, IconComponent],
  template: `
    <div class="tool tool--split">
      <div class="tool__main">
        <div class="tabs" role="tablist">
          @for (type of types; track type) {
            <button type="button" role="tab" [attr.aria-selected]="qrType() === type" [class.is-active]="qrType() === type"
                    (click)="qrType.set(type)">{{ t().types[type] }}</button>
          }
        </div>

        @switch (qrType()) {
          @case ('url') {
            <div class="field">
              <label class="field__label" for="qr-url">{{ t().url }}</label>
              <input id="qr-url" class="input" type="url" inputmode="url" autocomplete="url"
                     placeholder="https://toolvance.tech" [value]="url()" (input)="url.set($any($event.target).value)" />
              <p class="hint">{{ url() && !urlOk() ? t().urlInvalid : t().urlHint }}</p>
            </div>
          }
          @case ('text') {
            <div class="field">
              <label class="field__label" for="qr-text">{{ t().text }}</label>
              <textarea id="qr-text" class="textarea" rows="5" [value]="text()" (input)="text.set($any($event.target).value)"></textarea>
            </div>
          }
          @case ('wifi') {
            <div class="tool__grid">
              <div class="field">
                <label class="field__label" for="qr-ssid">{{ t().ssid }}</label>
                <input id="qr-ssid" class="input" [value]="wifi().ssid" (input)="setWifi('ssid', $any($event.target).value)" />
              </div>
              <div class="field">
                <label class="field__label" for="qr-security">{{ t().security }}</label>
                <select id="qr-security" class="input" [value]="wifi().security" (change)="setWifi('security', $any($event.target).value)">
                  <option value="WPA">WPA / WPA2 / WPA3</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">{{ t().none }}</option>
                </select>
              </div>
              @if (wifi().security !== 'nopass') {
                <div class="field">
                  <label class="field__label" for="qr-wifi-pass">{{ t().password }}</label>
                  <input id="qr-wifi-pass" class="input" type="text" autocomplete="off" spellcheck="false"
                         [value]="wifi().password" (input)="setWifi('password', $any($event.target).value)" />
                </div>
              }
            </div>
            <label class="check">
              <input type="checkbox" [checked]="wifi().hidden" (change)="setWifi('hidden', $any($event.target).checked)" />
              <span>{{ t().hidden }}</span>
            </label>
          }
          @case ('contact') {
            <div class="tool__grid">
              @for (f of contactFields; track f.key) {
                <div class="field">
                  <label class="field__label" [for]="'qr-c-' + f.key">{{ t()[f.key] }}</label>
                  <input class="input" [id]="'qr-c-' + f.key" [type]="f.type" [attr.autocomplete]="f.auto"
                         [value]="contact()[f.key]" (input)="setContact(f.key, $any($event.target).value)" />
                </div>
              }
            </div>
          }
        }

        <h3 class="tool__subtitle">{{ t().style }}</h3>
        <div class="tool__grid">
          <div class="field field--color">
            <label class="field__label" for="qr-fg">{{ t().foreground }}</label>
            <input id="qr-fg" type="color" [value]="fg()" (input)="fg.set($any($event.target).value)" />
            <code>{{ fg() }}</code>
          </div>
          <div class="field field--color">
            <label class="field__label" for="qr-bg">{{ t().background }}</label>
            <input id="qr-bg" type="color" [value]="bg()" (input)="bg.set($any($event.target).value)" />
            <code>{{ bg() }}</code>
          </div>
          <div class="field">
            <label class="field__label" for="qr-size">{{ t().size }} : {{ size() }} px</label>
            <input id="qr-size" type="range" class="range" min="128" max="1024" step="32" [value]="size()"
                   (input)="size.set(+$any($event.target).value)" />
          </div>
          <div class="field">
            <label class="field__label" for="qr-margin">{{ t().margin }} : {{ margin() }}</label>
            <input id="qr-margin" type="range" class="range" min="0" max="10" [value]="margin()"
                   (input)="margin.set(+$any($event.target).value)" />
          </div>
          <div class="field">
            <label class="field__label" for="qr-ecl">{{ t().correction }}</label>
            <select id="qr-ecl" class="input" [value]="level()" (change)="level.set($any($event.target).value)">
              @for (l of levels; track l) {
                <option [value]="l">{{ t().levels[l] }}</option>
              }
            </select>
          </div>
        </div>
      </div>

      <aside class="tool__side tool__side--center">
        <div class="qr-preview" [style.background]="bg()">
          @if (svgUrl()) {
            <img [src]="svgUrl()" [alt]="t().preview" width="280" height="280" />
          } @else {
            <p class="hint">{{ error() || t().empty }}</p>
          }
        </div>
        <div aria-live="polite">
          @if (warning() === 'low-contrast') {
            <p class="alert alert--warn">{{ t().lowContrast }}</p>
          } @else if (warning() === 'inverted') {
            <p class="alert alert--warn">{{ t().inverted }}</p>
          }
        </div>
        <div class="tool__actions tool__actions--stack">
          <button type="button" class="btn" [disabled]="!svg()" (click)="downloadPng()">
            <tv-icon name="download" [size]="16" /> {{ t().png }}
          </button>
          <button type="button" class="btn btn--outline" [disabled]="!svg()" (click)="downloadSvg()">
            <tv-icon name="download" [size]="16" /> {{ t().svg }}
          </button>
          <tv-copy-button [text]="payload()" [label]="t().copy" [copiedLabel]="t().copied"
                          (copied)="analytics.track('copy', 'qr-code-generator', lang())" />
        </div>
        @if (payload()) {
          <details class="encoded">
            <summary>{{ t().encoded }}</summary>
            <pre>{{ payload() }}</pre>
          </details>
        }
      </aside>
    </div>
  `,
})
export class QrCodeGeneratorComponent {
  readonly lang = input.required<Lang>();
  protected readonly analytics = inject(AnalyticsService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private qr: QrModule | null = null;

  protected readonly t = computed(() => I18N[this.lang()]);
  protected readonly types: QrType[] = ['url', 'text', 'wifi', 'contact'];
  protected readonly levels: ErrorLevel[] = ['L', 'M', 'Q', 'H'];
  protected readonly contactFields = [
    { key: 'firstName', type: 'text', auto: 'given-name' },
    { key: 'lastName', type: 'text', auto: 'family-name' },
    { key: 'organization', type: 'text', auto: 'organization' },
    { key: 'title', type: 'text', auto: 'organization-title' },
    { key: 'phone', type: 'tel', auto: 'tel' },
    { key: 'email', type: 'email', auto: 'email' },
    { key: 'website', type: 'url', auto: 'url' },
  ] as const;

  protected readonly qrType = signal<QrType>('url');
  protected readonly url = signal('');
  protected readonly text = signal('');
  protected readonly wifi = signal<WifiData>({ ssid: '', password: '', security: 'WPA', hidden: false });
  protected readonly contact = signal<ContactData>({
    firstName: '',
    lastName: '',
    organization: '',
    title: '',
    phone: '',
    email: '',
    website: '',
  });
  protected readonly fg = signal('#000000');
  protected readonly bg = signal('#ffffff');
  protected readonly size = signal(512);
  protected readonly margin = signal(4);
  protected readonly level = signal<ErrorLevel>('M');

  protected readonly svg = signal('');
  protected readonly error = signal('');
  protected readonly urlOk = computed(() => isLikelyUrl(this.url()));
  protected readonly warning = computed(() => colorWarning(this.fg(), this.bg()));
  protected readonly svgUrl = computed(() =>
    this.svg() ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(this.svg())}` : '',
  );

  protected readonly payload = computed(() => {
    switch (this.qrType()) {
      case 'url':
        return normalizeUrl(this.url());
      case 'text':
        return this.text();
      case 'wifi':
        return this.wifi().ssid.trim() ? wifiPayload(this.wifi()) : '';
      case 'contact': {
        const c = this.contact();
        return Object.values(c).some((v) => v.trim()) ? vcardPayload(c) : '';
      }
    }
  });

  constructor() {
    effect(() => {
      const payload = this.payload();
      const options = {
        errorCorrectionLevel: this.level(),
        margin: this.margin(),
        color: { dark: this.fg(), light: this.bg() },
      };
      if (!this.isBrowser) return;
      if (!payload) {
        this.svg.set('');
        this.error.set('');
        return;
      }
      this.render(payload, options);
    });
  }

  protected setWifi<K extends keyof WifiData>(key: K, value: WifiData[K]): void {
    this.wifi.update((w) => ({ ...w, [key]: value }));
  }

  protected setContact(key: keyof ContactData, value: string): void {
    this.contact.update((c) => ({ ...c, [key]: value }));
  }

  private async render(payload: string, options: object): Promise<void> {
    try {
      if (!this.qr) {
        // CommonJS package: depending on the bundler the API is on the module or on `default`.
        const mod = (await import('qrcode')) as QrModule & { default?: QrModule };
        this.qr = mod.default ?? mod;
      }
      const svg = await this.qr.toString(payload, { ...options, type: 'svg' });
      if (payload !== this.payload()) return; // a newer render is on its way
      this.svg.set(svg);
      this.error.set('');
      this.analytics.track('tool_used', 'qr-code-generator', this.lang());
    } catch {
      this.svg.set('');
      this.error.set(this.t().tooLong);
      this.analytics.track('tool_error', 'qr-code-generator', this.lang());
    }
  }

  protected async downloadPng(): Promise<void> {
    if (!this.qr || !this.payload()) return;
    const dataUrl = await this.qr.toDataURL(this.payload(), {
      errorCorrectionLevel: this.level(),
      margin: this.margin(),
      width: this.size(),
      color: { dark: this.fg(), light: this.bg() },
    });
    const bytes = Uint8Array.from(atob(dataUrl.split(',')[1]), (c) => c.charCodeAt(0));
    downloadBlob(new Blob([bytes], { type: 'image/png' }), `qr-code-${this.size()}px.png`);
    this.analytics.track('download', 'qr-code-generator', this.lang());
  }

  protected downloadSvg(): void {
    if (!this.svg()) return;
    // Give the vector the chosen size so it opens at the expected dimensions.
    const sized = this.svg().replace('<svg ', `<svg width="${this.size()}" height="${this.size()}" `);
    downloadBlob(new Blob([sized], { type: 'image/svg+xml' }), 'qr-code.svg');
    this.analytics.track('download', 'qr-code-generator', this.lang());
  }
}
