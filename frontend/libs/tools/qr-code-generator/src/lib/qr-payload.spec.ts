import { colorWarning, contrastRatio, isLikelyUrl, normalizeUrl, vcardPayload, wifiPayload } from './qr-payload';

describe('qr payloads', () => {
  it('builds Wi-Fi payloads with escaping', () => {
    expect(wifiPayload({ ssid: 'My;Net', password: 'p@ss:w,"d\\', security: 'WPA', hidden: false })).toBe(
      'WIFI:T:WPA;S:My\\;Net;P:p@ss\\:w\\,\\"d\\\\;;',
    );
    expect(wifiPayload({ ssid: 'Guest', password: 'ignored', security: 'nopass', hidden: true })).toBe(
      'WIFI:T:nopass;S:Guest;H:true;;',
    );
  });

  it('builds vCard 3.0 payloads', () => {
    const v = vcardPayload({
      firstName: 'Ada',
      lastName: 'Lovelace',
      organization: 'Engines, Ltd; R&D',
      title: '',
      phone: '+33 6 12 34 56 78',
      email: 'ada@example.com',
      website: 'example.com',
    });
    expect(v.split('\r\n')).toEqual([
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Lovelace;Ada;;;',
      'FN:Ada Lovelace',
      'ORG:Engines\\, Ltd\\; R&D',
      'TEL;TYPE=CELL:+33 6 12 34 56 78',
      'EMAIL:ada@example.com',
      'URL:https://example.com',
      'END:VCARD',
    ]);
  });

  it('normalizes and checks URLs', () => {
    expect(normalizeUrl('www.toolvance.tech')).toBe('https://www.toolvance.tech');
    expect(normalizeUrl('mailto:a@b.c')).toBe('mailto:a@b.c');
    expect(isLikelyUrl('toolvance.tech/fr')).toBe(true);
    expect(isLikelyUrl('hello')).toBe(false);
  });

  it('computes contrast and warnings', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21);
    expect(colorWarning('#000000', '#ffffff')).toBeNull();
    expect(colorWarning('#ffffff', '#000000')).toBe('inverted');
    expect(colorWarning('#bbbbbb', '#ffffff')).toBe('low-contrast');
  });
});
