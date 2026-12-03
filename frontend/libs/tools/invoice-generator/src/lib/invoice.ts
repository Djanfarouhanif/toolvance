// Pure invoice logic: parsing, totals and formatting. No DOM, no PDF library, fully unit-tested.
// Amounts are kept in the currency's minor unit (cents for EUR, units for XOF/JPY) to avoid
// floating-point drift; rounding happens once per line and once per tax rate.

export type DocKind = 'invoice' | 'receipt' | 'quote';
export type DocLang = 'en' | 'fr';

export interface Party {
  name: string;
  address: string;
  email: string;
  phone: string;
  taxId: string;
}

/** A line as typed by the user: numbers stay strings until computed. */
export interface LineItem {
  id: number;
  description: string;
  quantity: string;
  unitPrice: string;
  taxRate: string;
}

export interface InvoiceData {
  kind: DocKind;
  lang: DocLang;
  number: string;
  issueDate: string; // YYYY-MM-DD
  dueDate: string; // due date (invoice), validity (quote), payment date (receipt)
  currency: string;
  from: Party;
  to: Party;
  items: LineItem[];
  notes: string;
  paymentMethod: string;
}

export interface ComputedLine {
  description: string;
  quantity: number;
  unit: number; // minor units
  rate: number; // percent
  total: number; // minor units, before tax
}

export interface TaxLine {
  rate: number;
  base: number;
  amount: number;
}

export interface Totals {
  lines: ComputedLine[];
  subtotal: number;
  taxes: TaxLine[];
  tax: number;
  total: number;
  /** True when at least one line carries a non-zero tax rate. */
  hasTax: boolean;
  /** Ids of lines whose quantity, price or rate could not be read. */
  invalid: number[];
}

export const CURRENCIES = [
  'EUR', 'USD', 'GBP', 'CHF', 'CAD', 'AUD', 'XOF', 'XAF', 'MAD', 'TND', 'DZD', 'NGN', 'GHS', 'KES', 'ZAR', 'INR', 'JPY', 'CNY', 'BRL',
] as const;

export const emptyParty = (): Party => ({ name: '', address: '', email: '', phone: '', taxId: '' });

/**
 * Read a number typed by a person: "1 234,56", "1,234.56", "1234.5", "12,5".
 * When both separators appear, the last one is the decimal separator.
 * Returns 0 for an empty string and NaN for anything unreadable.
 */
export function parseDecimal(raw: string): number {
  let s = raw.replace(/[\s\u00a0\u202f']/g, '');
  if (!s) return 0;
  const comma = s.lastIndexOf(',');
  const dot = s.lastIndexOf('.');
  if (comma >= 0 && dot >= 0) {
    s = comma > dot ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
  } else if (comma >= 0) {
    s = s.split(',').length > 2 ? s.replace(/,/g, '') : s.replace(',', '.');
  }
  return /^-?\d*\.?\d+$/.test(s) || /^-?\d+\.$/.test(s) ? Number(s) : NaN;
}

/** Number of decimals a currency uses (2 for EUR, 0 for XOF and JPY). */
export function currencyDigits(currency: string): number {
  try {
    return new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits ?? 2;
  } catch {
    return 2;
  }
}

export function computeTotals(items: LineItem[], currency: string): Totals {
  const factor = 10 ** currencyDigits(currency);
  const invalid: number[] = [];
  const lines: ComputedLine[] = [];
  for (const item of items) {
    const quantity = parseDecimal(item.quantity);
    const price = parseDecimal(item.unitPrice);
    const rate = parseDecimal(item.taxRate);
    if ([quantity, price, rate].some((n) => !Number.isFinite(n)) || rate < 0 || rate > 100) {
      invalid.push(item.id);
      continue;
    }
    if (!item.description.trim() && !quantity && !price) continue; // untouched empty row
    const unit = Math.round(price * factor);
    lines.push({ description: item.description.trim(), quantity, unit, rate, total: Math.round(quantity * unit) });
  }
  const byRate = new Map<number, number>();
  for (const l of lines) byRate.set(l.rate, (byRate.get(l.rate) ?? 0) + l.total);
  const taxes = [...byRate.entries()]
    .filter(([rate]) => rate > 0)
    .sort(([a], [b]) => a - b)
    .map(([rate, base]) => ({ rate, base, amount: Math.round((base * rate) / 100) }));
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const tax = taxes.reduce((s, t) => s + t.amount, 0);
  return { lines, subtotal, taxes, tax, total: subtotal + tax, hasTax: taxes.length > 0, invalid };
}

const LOCALES: Record<DocLang, string> = { en: 'en-US', fr: 'fr-FR' };

export function formatMoney(minor: number, currency: string, lang: DocLang, display: 'symbol' | 'code' = 'symbol'): string {
  const digits = currencyDigits(currency);
  return new Intl.NumberFormat(LOCALES[lang], { style: 'currency', currency, currencyDisplay: display }).format(minor / 10 ** digits);
}

/** Quantities and rates: up to 3 decimals, localized ("1.5" / "1,5"). */
export function formatNumber(n: number, lang: DocLang): string {
  return new Intl.NumberFormat(LOCALES[lang], { maximumFractionDigits: 3 }).format(n);
}

/** "2026-12-03" -> "December 3, 2026" / "3 décembre 2026". Empty or invalid input gives "". */
export function formatDate(iso: string, lang: DocLang): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '';
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat(LOCALES[lang], { dateStyle: 'long', timeZone: 'UTC' }).format(d);
}

export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return '';
  d.setUTCDate(d.getUTCDate() + days);
  return isoDate(d);
}

const PREFIX: Record<DocLang, Record<DocKind, string>> = {
  en: { invoice: 'INV', receipt: 'RCPT', quote: 'QUO' },
  fr: { invoice: 'FAC', receipt: 'REC', quote: 'DEV' },
};

/** Suggested document number, e.g. "INV-2026-001". */
export function suggestNumber(kind: DocKind, lang: DocLang, issueDate: string): string {
  const year = /^\d{4}/.test(issueDate) ? issueDate.slice(0, 4) : String(new Date().getFullYear());
  return `${PREFIX[lang][kind]}-${year}-001`;
}

/** Characters the 14 standard PDF fonts can draw (Windows-1252 / WinAnsi). */
const WIN_ANSI_EXTRA = '€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ';

/**
 * Make text drawable with the built-in PDF fonts: typographic spaces become plain spaces,
 * a few common symbols get an equivalent, anything else unsupported becomes "?".
 */
export function pdfSafe(text: string): string {
  return text
    .replace(/[\u00a0\u2000-\u200a\u202f\u205f\u3000]/g, ' ')
    .replace(/[\u2010\u2011\u2012\u2212]/g, '-')
    .replace(/\r\n?/g, '\n')
    .replace(/[^\n\x20-\x7e\xa0-\xff]/g, (c) => (WIN_ANSI_EXTRA.includes(c) ? c : '?'));
}

/** Money for the PDF: currency symbol when the PDF font has it, ISO code otherwise ("₦" -> "NGN"). */
export function pdfMoney(minor: number, currency: string, lang: DocLang): string {
  const withSymbol = formatMoney(minor, currency, lang).replace(/[\u00a0\u202f]/g, ' ');
  return pdfSafe(withSymbol) === withSymbol ? withSymbol : pdfSafe(formatMoney(minor, currency, lang, 'code'));
}

/** File name for the download, e.g. "INV-2026-001.pdf". */
export function pdfFileName(data: Pick<InvoiceData, 'number' | 'kind'>): string {
  const base = data.number
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${base || data.kind}.pdf`;
}
