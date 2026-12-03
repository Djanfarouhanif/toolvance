import { ChangeDetectionStrategy, Component, PLATFORM_ID, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AnalyticsService } from '@toolvance/analytics';
import { Lang } from '@toolvance/content';
import { IconComponent, downloadBlob } from '@toolvance/shared-ui';
import {
  CURRENCIES,
  DocKind,
  DocLang,
  InvoiceData,
  LineItem,
  Party,
  addDays,
  computeTotals,
  emptyParty,
  formatDate,
  formatMoney,
  formatNumber,
  isoDate,
  pdfFileName,
  suggestNumber,
} from './invoice';
import { DOC_LABELS } from './labels';
import type { Logo } from './pdf';

const I18N = {
  en: {
    kinds: { invoice: 'Invoice', receipt: 'Receipt', quote: 'Quote' } as Record<DocKind, string>,
    document: 'Document',
    number: 'Number',
    issueDate: 'Issue date',
    secondDate: { invoice: 'Due date', receipt: 'Payment date', quote: 'Valid until' } as Record<DocKind, string>,
    currency: 'Currency',
    docLang: 'Document language',
    langs: { en: 'English', fr: 'French' } as Record<DocLang, string>,
    from: 'Your business',
    to: { invoice: 'Client', receipt: 'Paid by', quote: 'Client' } as Record<DocKind, string>,
    name: 'Name or company',
    address: 'Address',
    email: 'Email',
    phone: 'Phone',
    taxId: 'Tax / company ID',
    logo: 'Logo (PNG or JPG)',
    addLogo: 'Add a logo',
    removeLogo: 'Remove logo',
    logoError: 'Use a PNG or JPG image under 1 MB.',
    items: 'Items',
    description: 'Description',
    quantity: 'Qty',
    unitPrice: 'Unit price',
    taxRate: 'Tax %',
    lineTotal: 'Amount',
    removeLine: 'Remove this line',
    addLine: 'Add a line',
    invalidLine: 'Check the highlighted numbers: use digits, with a dot or a comma for decimals. Tax must be between 0 and 100.',
    paymentMethod: 'Payment method',
    paymentPlaceholder: 'Cash, card, bank transfer…',
    notes: 'Notes',
    notesPlaceholder: 'Payment terms, bank details (IBAN), legal mentions…',
    remember: 'Remember my business details and logo on this device',
    preview: 'Preview',
    subtotal: 'Subtotal',
    tax: 'Tax',
    total: 'Total',
    download: 'Download PDF',
    working: 'Creating the PDF…',
    reset: 'New document',
    empty: 'Add at least one line with a description or an amount.',
    pdfError: 'The PDF could not be created. Please try again.',
  },
  fr: {
    kinds: { invoice: 'Facture', receipt: 'Reçu', quote: 'Devis' } as Record<DocKind, string>,
    document: 'Document',
    number: 'Numéro',
    issueDate: "Date d'émission",
    secondDate: { invoice: "Date d'échéance", receipt: 'Date du paiement', quote: "Valable jusqu'au" } as Record<DocKind, string>,
    currency: 'Devise',
    docLang: 'Langue du document',
    langs: { en: 'Anglais', fr: 'Français' } as Record<DocLang, string>,
    from: 'Votre entreprise',
    to: { invoice: 'Client', receipt: 'Payé par', quote: 'Client' } as Record<DocKind, string>,
    name: 'Nom ou raison sociale',
    address: 'Adresse',
    email: 'E-mail',
    phone: 'Téléphone',
    taxId: 'SIRET / n° de TVA',
    logo: 'Logo (PNG ou JPG)',
    addLogo: 'Ajouter un logo',
    removeLogo: 'Retirer le logo',
    logoError: 'Utilisez une image PNG ou JPG de moins de 1 Mo.',
    items: 'Lignes',
    description: 'Désignation',
    quantity: 'Qté',
    unitPrice: 'Prix unitaire',
    taxRate: 'TVA %',
    lineTotal: 'Montant',
    removeLine: 'Supprimer cette ligne',
    addLine: 'Ajouter une ligne',
    invalidLine: 'Vérifiez les nombres signalés : des chiffres, avec un point ou une virgule pour les décimales. La TVA doit être entre 0 et 100.',
    paymentMethod: 'Moyen de paiement',
    paymentPlaceholder: 'Espèces, carte, virement…',
    notes: 'Notes',
    notesPlaceholder: 'Conditions de paiement, coordonnées bancaires (IBAN), mentions légales…',
    remember: 'Mémoriser mes coordonnées et mon logo sur cet appareil',
    preview: 'Aperçu',
    subtotal: 'Total HT',
    tax: 'TVA',
    total: 'Total',
    download: 'Télécharger le PDF',
    working: 'Création du PDF…',
    reset: 'Nouveau document',
    empty: 'Ajoutez au moins une ligne avec une désignation ou un montant.',
    pdfError: "Le PDF n'a pas pu être créé. Réessayez.",
  },
};

const STORAGE_KEY = 'tv-invoice-sender';
const MAX_LOGO_BYTES = 1024 * 1024;

interface Saved {
  from: Party;
  logo: Logo | null;
  currency: string;
  notes: string;
}

@Component({
  selector: 'tv-invoice-generator',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="tool tool--split invoice">
      <div class="tool__main">
        <div class="tabs" role="tablist" [attr.aria-label]="t().document">
          @for (k of kinds; track k) {
            <button type="button" role="tab" [attr.aria-selected]="kind() === k" [class.is-active]="kind() === k"
                    (click)="setKind(k)">{{ t().kinds[k] }}</button>
          }
        </div>

        <div class="tool__grid">
          <div class="field">
            <label class="field__label" for="inv-number">{{ t().number }}</label>
            <input id="inv-number" class="input" [value]="number()" (input)="number.set($any($event.target).value)" />
          </div>
          <div class="field">
            <label class="field__label" for="inv-date">{{ t().issueDate }}</label>
            <input id="inv-date" class="input" type="date" [value]="issueDate()" (input)="issueDate.set($any($event.target).value)" />
          </div>
          <div class="field">
            <label class="field__label" for="inv-date2">{{ t().secondDate[kind()] }}</label>
            <input id="inv-date2" class="input" type="date" [value]="dueDate()" (input)="dueDate.set($any($event.target).value)" />
          </div>
          <div class="field">
            <label class="field__label" for="inv-currency">{{ t().currency }}</label>
            <select id="inv-currency" class="input" [value]="currency()" (change)="currency.set($any($event.target).value)">
              @for (c of currencies; track c) {
                <option [value]="c" [selected]="c === currency()">{{ c }}</option>
              }
            </select>
          </div>
          <div class="field">
            <label class="field__label" for="inv-lang">{{ t().docLang }}</label>
            <select id="inv-lang" class="input" [value]="docLang()" (change)="setDocLang($any($event.target).value)">
              @for (l of docLangs; track l) {
                <option [value]="l" [selected]="l === docLang()">{{ t().langs[l] }}</option>
              }
            </select>
          </div>
        </div>

        <div class="tool__columns">
          @for (side of sides; track side) {
            <fieldset class="invoice__party">
              <legend class="tool__subtitle">{{ side === 'from' ? t().from : t().to[kind()] }}</legend>
              @for (f of partyFields; track f.key) {
                <div class="field">
                  <label class="field__label" [for]="'inv-' + side + '-' + f.key">{{ t()[f.key] }}</label>
                  @if (f.key === 'address') {
                    <textarea class="textarea" rows="3" [id]="'inv-' + side + '-' + f.key" [attr.autocomplete]="side === 'from' ? f.auto : 'off'"
                              [value]="party(side)[f.key]" (input)="setParty(side, f.key, $any($event.target).value)"></textarea>
                  } @else {
                    <input class="input" [id]="'inv-' + side + '-' + f.key" [type]="f.type" [attr.autocomplete]="side === 'from' ? f.auto : 'off'"
                           [value]="party(side)[f.key]" (input)="setParty(side, f.key, $any($event.target).value)" />
                  }
                </div>
              }
              @if (side === 'from') {
                <div class="field">
                  <span class="field__label">{{ t().logo }}</span>
                  @if (logo(); as l) {
                    <div class="invoice__logo">
                      <img [src]="l.dataUrl" alt="" />
                      <button type="button" class="btn btn--sm btn--outline" (click)="logo.set(null)">{{ t().removeLogo }}</button>
                    </div>
                  } @else {
                    <label class="btn btn--sm btn--outline file-button">
                      {{ t().addLogo }}
                      <input type="file" class="visually-hidden" accept="image/png,image/jpeg" (change)="onLogo($any($event.target))" />
                    </label>
                  }
                  @if (logoError()) { <p class="field__error">{{ t().logoError }}</p> }
                </div>
              }
            </fieldset>
          }
        </div>

        <h3 class="tool__subtitle">{{ t().items }}</h3>
        <div class="invoice__items">
          <div class="invoice__row invoice__row--head" aria-hidden="true">
            <span>{{ t().description }}</span><span>{{ t().quantity }}</span><span>{{ t().unitPrice }}</span>
            <span>{{ t().taxRate }}</span><span class="num">{{ t().lineTotal }}</span><span></span>
          </div>
          @for (item of items(); track item.id; let i = $index) {
            <div class="invoice__row">
              <input class="input" [attr.aria-label]="t().description + ' ' + (i + 1)" [placeholder]="t().description"
                     [value]="item.description" (input)="setItem(item.id, 'description', $any($event.target).value)" />
              <input class="input" inputmode="decimal" [attr.aria-label]="t().quantity" [placeholder]="t().quantity"
                     [attr.aria-invalid]="isInvalid(item.id)" [value]="item.quantity" (input)="setItem(item.id, 'quantity', $any($event.target).value)" />
              <input class="input" inputmode="decimal" [attr.aria-label]="t().unitPrice" [placeholder]="t().unitPrice"
                     [attr.aria-invalid]="isInvalid(item.id)" [value]="item.unitPrice" (input)="setItem(item.id, 'unitPrice', $any($event.target).value)" />
              <input class="input" inputmode="decimal" [attr.aria-label]="t().taxRate" [placeholder]="t().taxRate"
                     [attr.aria-invalid]="isInvalid(item.id)" [value]="item.taxRate" (input)="setItem(item.id, 'taxRate', $any($event.target).value)" />
              <span class="num invoice__line-total">{{ lineTotal(item) }}</span>
              <button type="button" class="btn btn--ghost btn--sm invoice__remove" [attr.aria-label]="t().removeLine"
                      [disabled]="items().length === 1" (click)="removeItem(item.id)">
                <tv-icon name="close" [size]="16" />
              </button>
            </div>
          }
        </div>
        @if (totals().invalid.length) { <p class="alert alert--warn">{{ t().invalidLine }}</p> }
        <button type="button" class="btn btn--outline btn--sm" (click)="addItem()">+ {{ t().addLine }}</button>

        <div class="tool__columns invoice__extra">
          @if (kind() === 'receipt') {
            <div class="field">
              <label class="field__label" for="inv-payment">{{ t().paymentMethod }}</label>
              <input id="inv-payment" class="input" [placeholder]="t().paymentPlaceholder" [value]="paymentMethod()"
                     (input)="paymentMethod.set($any($event.target).value)" />
            </div>
          }
          <div class="field">
            <label class="field__label" for="inv-notes">{{ t().notes }}</label>
            <textarea id="inv-notes" class="textarea" rows="3" [placeholder]="t().notesPlaceholder" [value]="notes()"
                      (input)="notes.set($any($event.target).value)"></textarea>
          </div>
        </div>

        <label class="check">
          <input type="checkbox" [checked]="remember()" (change)="setRemember($any($event.target).checked)" />
          <span>{{ t().remember }}</span>
        </label>
      </div>

      <aside class="tool__side tool__side--center">
        <p class="tool__subtitle">{{ t().preview }}</p>
        <div class="invoice-paper" [attr.lang]="docLang()">
          <div class="invoice-paper__head">
            <div>
              @if (logo(); as l) { <img class="invoice-paper__logo" [src]="l.dataUrl" alt="" /> }
              @else if (from().name.trim()) { <strong class="invoice-paper__brand">{{ from().name }}</strong> }
            </div>
            <div class="invoice-paper__refs">
              <strong class="invoice-paper__title">{{ L().title[kind()] }}</strong>
              @if (number().trim()) { <span>{{ L().number }} {{ number() }}</span> }
              @if (fmtDate(issueDate())) { <span>{{ fmtDate(issueDate()) }}</span> }
              @if (fmtDate(dueDate())) { <span>{{ L().secondDate[kind()] }} : {{ fmtDate(dueDate()) }}</span> }
              @if (kind() === 'receipt') { <span class="invoice-paper__stamp">{{ L().paid }}</span> }
            </div>
          </div>
          <div class="invoice-paper__parties">
            <div><small>{{ L().from }}</small><b>{{ from().name }}</b><span>{{ from().address }}</span></div>
            <div><small>{{ L().to[kind()] }}</small><b>{{ to().name }}</b><span>{{ to().address }}</span></div>
          </div>
          <table>
            <tbody>
              @for (l of totals().lines; track $index) {
                <tr><td>{{ l.description }}</td><td class="num">{{ qty(l.quantity) }} × {{ money(l.unit) }}</td><td class="num">{{ money(l.total) }}</td></tr>
              }
            </tbody>
          </table>
          <dl class="invoice-paper__totals">
            @if (totals().hasTax) {
              <div><dt>{{ L().subtotal }}</dt><dd>{{ money(totals().subtotal) }}</dd></div>
              @for (tx of totals().taxes; track tx.rate) {
                <div><dt>{{ L().taxLine }} {{ qty(tx.rate) }} %</dt><dd>{{ money(tx.amount) }}</dd></div>
              }
            }
            <div class="is-total"><dt>{{ (totals().hasTax ? L().total : L().totalNoTax)[kind()] }}</dt><dd>{{ money(totals().total) }}</dd></div>
          </dl>
        </div>

        <div class="tool__actions tool__actions--stack" aria-live="polite">
          <button type="button" class="btn" [disabled]="!canDownload() || working()" (click)="download()">
            <tv-icon name="download" [size]="16" /> {{ working() ? t().working : t().download }}
          </button>
          @if (!totals().lines.length) { <p class="hint">{{ t().empty }}</p> }
          @if (pdfError()) { <p class="alert alert--error">{{ t().pdfError }}</p> }
          <button type="button" class="btn btn--outline" (click)="reset()">{{ t().reset }}</button>
        </div>
      </aside>
    </div>
  `,
})
export class InvoiceGeneratorComponent {
  readonly lang = input.required<Lang>();
  protected readonly analytics = inject(AnalyticsService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly t = computed(() => I18N[this.lang()]);
  protected readonly kinds: DocKind[] = ['invoice', 'quote', 'receipt'];
  protected readonly docLangs: DocLang[] = ['en', 'fr'];
  protected readonly currencies = CURRENCIES;
  protected readonly sides = ['from', 'to'] as const;
  protected readonly partyFields = [
    { key: 'name', type: 'text', auto: 'organization' },
    { key: 'email', type: 'email', auto: 'email' },
    { key: 'phone', type: 'tel', auto: 'tel' },
    { key: 'taxId', type: 'text', auto: 'off' },
    { key: 'address', type: 'text', auto: 'street-address' },
  ] as const;

  private nextId = 1;
  protected readonly kind = signal<DocKind>('invoice');
  protected readonly docLang = signal<DocLang>('en');
  protected readonly number = signal('');
  protected readonly issueDate = signal('');
  protected readonly dueDate = signal('');
  protected readonly currency = signal<string>('USD');
  protected readonly from = signal<Party>(emptyParty());
  protected readonly to = signal<Party>(emptyParty());
  protected readonly items = signal<LineItem[]>([this.newItem()]);
  protected readonly notes = signal('');
  protected readonly paymentMethod = signal('');
  protected readonly logo = signal<Logo | null>(null);
  protected readonly logoError = signal(false);
  protected readonly remember = signal(false);
  protected readonly working = signal(false);
  protected readonly pdfError = signal(false);

  protected readonly L = computed(() => DOC_LABELS[this.docLang()]);
  protected readonly totals = computed(() => computeTotals(this.items(), this.currency()));
  protected readonly canDownload = computed(() => this.totals().lines.length > 0 && !this.totals().invalid.length);

  constructor() {
    // Defaults follow the page language once it is known; saved sender details win.
    effect(() => {
      const lang = this.lang();
      untracked(() => {
        this.docLang.set(lang);
        this.currency.set(lang === 'fr' ? 'EUR' : 'USD');
        this.resetDocument();
        this.restore();
      });
    });
    // Keep the saved copy in sync while "remember" is ticked.
    effect(() => {
      const saved: Saved = { from: this.from(), logo: this.logo(), currency: this.currency(), notes: this.notes() };
      if (!this.isBrowser || !this.remember()) return;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      } catch {
        /* storage full or blocked: the document still works */
      }
    });
  }

  protected party(side: 'from' | 'to'): Party {
    return side === 'from' ? this.from() : this.to();
  }

  protected setParty(side: 'from' | 'to', key: keyof Party, value: string): void {
    (side === 'from' ? this.from : this.to).update((p) => ({ ...p, [key]: value }));
  }

  protected setKind(kind: DocKind): void {
    const previous = this.number();
    const wasSuggested = !previous || previous === suggestNumber(this.kind(), this.docLang(), this.issueDate());
    this.kind.set(kind);
    if (wasSuggested) this.number.set(suggestNumber(kind, this.docLang(), this.issueDate()));
    this.dueDate.set(kind === 'receipt' ? this.issueDate() : addDays(this.issueDate(), 30));
  }

  protected setDocLang(lang: DocLang): void {
    const wasSuggested = this.number() === suggestNumber(this.kind(), this.docLang(), this.issueDate());
    this.docLang.set(lang);
    if (wasSuggested) this.number.set(suggestNumber(this.kind(), lang, this.issueDate()));
  }

  protected setItem(id: number, key: 'description' | 'quantity' | 'unitPrice' | 'taxRate', value: string): void {
    this.items.update((items) => items.map((i) => (i.id === id ? { ...i, [key]: value } : i)));
  }

  protected addItem(): void {
    const last = this.items().at(-1);
    this.items.update((items) => [...items, { ...this.newItem(), taxRate: last?.taxRate ?? '0' }]);
  }

  protected removeItem(id: number): void {
    this.items.update((items) => (items.length > 1 ? items.filter((i) => i.id !== id) : items));
  }

  protected isInvalid(id: number): boolean {
    return this.totals().invalid.includes(id);
  }

  protected lineTotal(item: LineItem): string {
    const line = computeTotals([item], this.currency()).lines[0];
    return line ? this.money(line.total) : '';
  }

  protected money(minor: number): string {
    return formatMoney(minor, this.currency(), this.docLang());
  }

  protected qty(n: number): string {
    return formatNumber(n, this.docLang());
  }

  protected fmtDate(iso: string): string {
    return formatDate(iso, this.docLang());
  }

  protected onLogo(input: HTMLInputElement): void {
    const file = input.files?.[0];
    input.value = '';
    this.logoError.set(false);
    if (!file) return;
    const format = file.type === 'image/png' ? 'PNG' : file.type === 'image/jpeg' ? 'JPEG' : null;
    if (!format || file.size > MAX_LOGO_BYTES) {
      this.logoError.set(true);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      const img = new Image();
      img.onload = () => this.logo.set({ dataUrl, format, width: img.naturalWidth, height: img.naturalHeight });
      img.onerror = () => this.logoError.set(true);
      img.src = dataUrl;
    };
    reader.onerror = () => this.logoError.set(true);
    reader.readAsDataURL(file);
  }

  protected setRemember(on: boolean): void {
    this.remember.set(on);
    if (!on && this.isBrowser) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* ignore */
      }
    }
  }

  protected reset(): void {
    this.resetDocument();
    this.pdfError.set(false);
  }

  protected async download(): Promise<void> {
    if (!this.canDownload() || this.working()) return;
    this.working.set(true);
    this.pdfError.set(false);
    try {
      const [{ jsPDF }, { buildInvoicePdf }] = await Promise.all([import('jspdf'), import('./pdf')]);
      const data = this.data();
      const blob = buildInvoicePdf(jsPDF, data, this.totals(), this.logo());
      downloadBlob(blob, pdfFileName(data));
      this.analytics.track('tool_used', 'invoice-generator', this.lang());
      this.analytics.track('download', 'invoice-generator', this.lang());
    } catch {
      this.pdfError.set(true);
      this.analytics.track('tool_error', 'invoice-generator', this.lang());
    } finally {
      this.working.set(false);
    }
  }

  private data(): InvoiceData {
    return {
      kind: this.kind(),
      lang: this.docLang(),
      number: this.number(),
      issueDate: this.issueDate(),
      dueDate: this.dueDate(),
      currency: this.currency(),
      from: this.from(),
      to: this.to(),
      items: this.items(),
      notes: this.notes(),
      paymentMethod: this.kind() === 'receipt' ? this.paymentMethod() : '',
    };
  }

  private newItem(): LineItem {
    return { id: this.nextId++, description: '', quantity: '1', unitPrice: '', taxRate: '0' };
  }

  /** Clears the client and the lines; keeps the sender, logo, currency and notes. */
  private resetDocument(): void {
    const today = isoDate(new Date());
    this.issueDate.set(today);
    this.number.set(suggestNumber(this.kind(), this.docLang(), today));
    this.dueDate.set(this.kind() === 'receipt' ? today : addDays(today, 30));
    this.to.set(emptyParty());
    this.items.set([this.newItem()]);
    this.paymentMethod.set('');
  }

  private restore(): void {
    if (!this.isBrowser) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as Partial<Saved>;
      if (saved.from) this.from.set({ ...emptyParty(), ...saved.from });
      if (saved.logo?.dataUrl?.startsWith('data:image/')) this.logo.set(saved.logo);
      if (saved.currency && (CURRENCIES as readonly string[]).includes(saved.currency)) this.currency.set(saved.currency);
      if (typeof saved.notes === 'string') this.notes.set(saved.notes);
      this.remember.set(true);
    } catch {
      /* corrupted entry: start fresh */
    }
  }
}
