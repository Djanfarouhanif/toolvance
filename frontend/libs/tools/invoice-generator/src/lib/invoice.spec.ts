import { LineItem, addDays, computeTotals, currencyDigits, formatDate, parseDecimal, pdfFileName, pdfMoney, pdfSafe, suggestNumber } from './invoice';

const item = (id: number, quantity: string, unitPrice: string, taxRate = '0', description = 'Work'): LineItem => ({
  id,
  description,
  quantity,
  unitPrice,
  taxRate,
});

describe('parseDecimal', () => {
  it.each([
    ['', 0],
    ['12', 12],
    ['12.5', 12.5],
    ['12,5', 12.5],
    ['1 234,56', 1234.56],
    ['1 234,56', 1234.56],
    ['1,234.56', 1234.56],
    ['1.234,56', 1234.56],
    ['1,234,567', 1234567],
    ['-10', -10],
    ['.5', 0.5],
  ])('reads %j as %d', (raw, expected) => expect(parseDecimal(raw)).toBeCloseTo(expected));

  it.each(['abc', '12a', '1.2.3,4,5', '--1'])('rejects %j', (raw) => expect(parseDecimal(raw)).toBeNaN());
});

describe('computeTotals', () => {
  it('sums lines and groups tax by rate, rounding per line and per rate', () => {
    const t = computeTotals([item(1, '3', '19.99', '20'), item(2, '1.5', '40', '20'), item(3, '2', '5.5', '5.5')], 'EUR');
    expect(t.lines.map((l) => l.total)).toEqual([5997, 6000, 1100]);
    expect(t.subtotal).toBe(13097);
    expect(t.taxes).toEqual([
      { rate: 5.5, base: 1100, amount: 61 },
      { rate: 20, base: 11997, amount: 2399 },
    ]);
    expect(t.total).toBe(13097 + 61 + 2399);
    expect(t.hasTax).toBe(true);
  });

  it('works without tax and skips untouched empty rows', () => {
    const t = computeTotals([item(1, '2', '100'), { id: 2, description: '', quantity: '', unitPrice: '', taxRate: '' }], 'USD');
    expect(t.lines).toHaveLength(1);
    expect(t.hasTax).toBe(false);
    expect(t.total).toBe(20000);
  });

  it('uses whole units for zero-decimal currencies', () => {
    expect(currencyDigits('XOF')).toBe(0);
    expect(computeTotals([item(1, '3', '1500', '18')], 'XOF').total).toBe(5310);
  });

  it('allows negative lines for discounts', () => {
    expect(computeTotals([item(1, '1', '100'), item(2, '1', '-15', '0', 'Discount')], 'EUR').total).toBe(8500);
  });

  it('reports unreadable numbers and out-of-range rates', () => {
    const t = computeTotals([item(1, 'x', '10'), item(2, '1', '10', '120'), item(3, '1', '10')], 'EUR');
    expect(t.invalid).toEqual([1, 2]);
    expect(t.total).toBe(1000);
  });
});

describe('formatting', () => {
  it('formats dates in the document language, in UTC', () => {
    expect(formatDate('2026-12-03', 'en')).toBe('December 3, 2026');
    expect(formatDate('2026-12-03', 'fr')).toBe('3 décembre 2026');
    expect(formatDate('', 'en')).toBe('');
    expect(addDays('2026-12-15', 30)).toBe('2027-01-14');
  });

  it('suggests a localized number', () => {
    expect(suggestNumber('invoice', 'en', '2026-12-03')).toBe('INV-2026-001');
    expect(suggestNumber('quote', 'fr', '2026-12-03')).toBe('DEV-2026-001');
  });

  it('keeps PDF text in the standard font character set', () => {
    expect(pdfSafe('Café « déjà » – 1 000 € ™')).toBe('Café « déjà » – 1 000 € ™');
    expect(pdfSafe('Привет ₦ 你好')).toBe('?????? ? ??');
  });

  it('falls back to the ISO code when the PDF font lacks the currency symbol', () => {
    expect(pdfMoney(123456, 'EUR', 'fr')).toBe('1 234,56 €');
    expect(pdfMoney(123456, 'USD', 'en')).toBe('$1,234.56');
    expect(pdfMoney(5000, 'NGN', 'en')).toMatch(/^NGN\s?50\.00$/);
  });

  it('builds a safe file name', () => {
    expect(pdfFileName({ number: 'FAC 2026/001 é', kind: 'invoice' })).toBe('FAC-2026-001-e.pdf');
    expect(pdfFileName({ number: '', kind: 'receipt' })).toBe('receipt.pdf');
  });
});
