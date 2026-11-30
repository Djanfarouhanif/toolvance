export type QrType = 'url' | 'text' | 'wifi' | 'contact';
export type WifiSecurity = 'WPA' | 'WEP' | 'nopass';
export type ErrorLevel = 'L' | 'M' | 'Q' | 'H';

export interface WifiData {
  ssid: string;
  password: string;
  security: WifiSecurity;
  hidden: boolean;
}

export interface ContactData {
  firstName: string;
  lastName: string;
  organization: string;
  title: string;
  phone: string;
  email: string;
  website: string;
}

/** Escapes \ ; , : " as required by the WIFI: URI scheme (ZXing format). */
export function escapeWifi(value: string): string {
  return value.replace(/([\\;,:"])/g, '\\$1');
}

export function wifiPayload(data: WifiData): string {
  const parts = [`T:${data.security}`, `S:${escapeWifi(data.ssid)}`];
  if (data.security !== 'nopass') parts.push(`P:${escapeWifi(data.password)}`);
  if (data.hidden) parts.push('H:true');
  return `WIFI:${parts.join(';')};;`;
}

/** Escapes text values for vCard 3.0 (RFC 2426). */
export function escapeVcard(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
}

export function vcardPayload(c: ContactData): string {
  const e = (v: string) => escapeVcard(v.trim());
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', `N:${e(c.lastName)};${e(c.firstName)};;;`];
  lines.push(`FN:${e([c.firstName, c.lastName].filter((v) => v.trim()).join(' ') || c.organization)}`);
  if (c.organization.trim()) lines.push(`ORG:${e(c.organization)}`);
  if (c.title.trim()) lines.push(`TITLE:${e(c.title)}`);
  if (c.phone.trim()) lines.push(`TEL;TYPE=CELL:${e(c.phone)}`);
  if (c.email.trim()) lines.push(`EMAIL:${e(c.email)}`);
  if (c.website.trim()) lines.push(`URL:${e(normalizeUrl(c.website))}`);
  lines.push('END:VCARD');
  return lines.join('\r\n');
}

/** Adds https:// when the scheme is missing (www.example.com -> https://www.example.com). */
export function normalizeUrl(value: string): string {
  const v = value.trim();
  if (!v) return '';
  return /^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`;
}

export function isLikelyUrl(value: string): boolean {
  try {
    const url = new URL(normalizeUrl(value));
    return ['http:', 'https:'].includes(url.protocol) && url.hostname.includes('.');
  } catch {
    return false;
  }
}

// --- Colors -----------------------------------------------------------------

function channel(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function luminance(hex: string): number {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return 0;
  const n = parseInt(m[1], 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

/** WCAG contrast ratio, 1–21. */
export function contrastRatio(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

export type ColorWarning = 'low-contrast' | 'inverted' | null;

export function colorWarning(foreground: string, background: string): ColorWarning {
  if (contrastRatio(foreground, background) < 4) return 'low-contrast';
  if (luminance(foreground) > luminance(background)) return 'inverted';
  return null;
}
