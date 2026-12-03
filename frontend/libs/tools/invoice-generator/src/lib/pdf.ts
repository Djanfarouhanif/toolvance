import type { jsPDF as JsPdf } from 'jspdf';
import { InvoiceData, Party, Totals, formatDate, formatNumber, pdfMoney, pdfSafe } from './invoice';
import { DOC_LABELS } from './labels';

export interface Logo {
  dataUrl: string;
  format: 'PNG' | 'JPEG';
  width: number;
  height: number;
}

type JsPdfCtor = new (options: { unit: 'mm'; format: 'a4' }) => JsPdf;

const PAGE_W = 210;
const PAGE_H = 297;
const M = 18; // margin
const CONTENT_W = PAGE_W - 2 * M;
const INK: [number, number, number] = [17, 17, 17];
const MUTED: [number, number, number] = [110, 110, 110];
const LINE: [number, number, number] = [210, 210, 210];
const PT = 0.3528; // mm per point

const lineHeight = (size: number) => size * PT * 1.35;

/** Draws the document on A4 pages with the 14 standard PDF fonts (no font download needed). */
export function buildInvoicePdf(JsPDF: JsPdfCtor, data: InvoiceData, totals: Totals, logo: Logo | null): Blob {
  const L = DOC_LABELS[data.lang];
  const doc = new JsPDF({ unit: 'mm', format: 'a4' });
  const title = L.title[data.kind];
  doc.setProperties({ title: pdfSafe(`${title} ${data.number}`.trim()), creator: 'Toolvance' });
  const money = (minor: number) => pdfMoney(minor, data.currency, data.lang);

  const text = (value: string, x: number, y: number, opts: { size?: number; bold?: boolean; color?: [number, number, number]; align?: 'left' | 'right' | 'center' } = {}) => {
    doc.setFont('helvetica', opts.bold ? 'bold' : 'normal');
    doc.setFontSize(opts.size ?? 9.5);
    doc.setTextColor(...(opts.color ?? INK));
    doc.text(pdfSafe(value), x, y, { align: opts.align ?? 'left', baseline: 'top' });
  };
  const wrap = (value: string, width: number, size: number, bold = false): string[] => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    return doc.splitTextToSize(pdfSafe(value), width) as string[];
  };

  // --- Header: logo or sender name on the left, document title and references on the right.
  let y = M;
  let leftBottom = y;
  if (logo) {
    const maxW = 50;
    const maxH = 22;
    const ratio = Math.min(maxW / logo.width, maxH / logo.height);
    const w = logo.width * ratio;
    const h = logo.height * ratio;
    doc.addImage(logo.dataUrl, logo.format, M, y, w, h);
    leftBottom = y + h;
  } else if (data.from.name.trim()) {
    const lines = wrap(data.from.name, CONTENT_W / 2, 15, true);
    lines.forEach((l, i) => text(l, M, y + i * lineHeight(15), { size: 15, bold: true }));
    leftBottom = y + lines.length * lineHeight(15);
  }

  text(title.toUpperCase(), PAGE_W - M, y, { size: 22, bold: true, align: 'right' });
  let ry = y + lineHeight(22) + 1;
  const refs: [string, string][] = [];
  if (data.number.trim()) refs.push([L.number, data.number.trim()]);
  if (formatDate(data.issueDate, data.lang)) refs.push([L.issueDate, formatDate(data.issueDate, data.lang)]);
  if (formatDate(data.dueDate, data.lang)) refs.push([L.secondDate[data.kind], formatDate(data.dueDate, data.lang)]);
  for (const [label, value] of refs) {
    text(value, PAGE_W - M, ry, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    const valueW = doc.getTextWidth(pdfSafe(value));
    text(`${label}  `, PAGE_W - M - valueW, ry, { color: MUTED, align: 'right' });
    ry += lineHeight(9.5);
  }
  if (data.kind === 'receipt') {
    ry += 2;
    doc.setDrawColor(...INK);
    doc.setLineWidth(0.6);
    const stamp = L.paid;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    const sw = doc.getTextWidth(pdfSafe(stamp)) + 8;
    doc.rect(PAGE_W - M - sw, ry, sw, 8);
    text(stamp, PAGE_W - M - sw / 2, ry + 1.8, { size: 12, bold: true, align: 'center' });
    ry += 10;
  }

  // --- Parties.
  y = Math.max(leftBottom, ry) + 10;
  const colW = CONTENT_W / 2 - 6;
  const party = (label: string, p: Party, x: number): number => {
    let py = y;
    text(label.toUpperCase(), x, py, { size: 7.5, bold: true, color: MUTED });
    py += lineHeight(7.5) + 0.8;
    if (p.name.trim()) {
      for (const l of wrap(p.name, colW, 10.5, true)) {
        text(l, x, py, { size: 10.5, bold: true });
        py += lineHeight(10.5);
      }
    }
    const rest = [p.address, p.email, p.phone, p.taxId.trim() ? `${L.taxId}: ${p.taxId.trim()}` : '']
      .flatMap((v) => v.split('\n'))
      .map((v) => v.trim())
      .filter(Boolean);
    for (const v of rest) {
      for (const l of wrap(v, colW, 9.5)) {
        text(l, x, py);
        py += lineHeight(9.5);
      }
    }
    return py;
  };
  const fromBottom = party(L.from, data.from, M);
  const toBottom = party(L.to[data.kind], data.to, M + CONTENT_W / 2 + 6);
  y = Math.max(fromBottom, toBottom) + 10;

  // --- Items table.
  const cols = totals.hasTax
    ? { qty: 16, unit: 28, tax: 16, amount: 30 }
    : { qty: 18, unit: 32, tax: 0, amount: 32 };
  const descW = CONTENT_W - cols.qty - cols.unit - cols.tax - cols.amount;
  const xAmount = PAGE_W - M - 2;
  const xTax = xAmount - cols.amount;
  const xUnit = xTax - cols.tax;
  const xQty = xUnit - cols.unit;

  const header = () => {
    doc.setFillColor(...INK);
    doc.rect(M, y, CONTENT_W, 8, 'F');
    const white: [number, number, number] = [255, 255, 255];
    const o = { size: 8, bold: true, color: white };
    text(L.description.toUpperCase(), M + 2, y + 2.4, o);
    text(L.quantity.toUpperCase(), xQty, y + 2.4, { ...o, align: 'right' });
    text(L.unitPrice.toUpperCase(), xUnit, y + 2.4, { ...o, align: 'right' });
    if (totals.hasTax) text(L.tax.toUpperCase(), xTax, y + 2.4, { ...o, align: 'right' });
    text((totals.hasTax ? L.amount : L.amountNoTax).toUpperCase(), xAmount, y + 2.4, { ...o, align: 'right' });
    y += 8;
  };
  const bottomLimit = PAGE_H - M - 10;
  const newPage = () => {
    doc.addPage();
    y = M;
  };

  header();
  for (const line of totals.lines) {
    const desc = wrap(line.description || '-', descW - 6, 9.5);
    const rowH = desc.length * lineHeight(9.5) + 4;
    if (y + rowH > bottomLimit) {
      newPage();
      header();
    }
    const ty = y + 2;
    desc.forEach((l, i) => text(l, M + 2, ty + i * lineHeight(9.5)));
    text(formatNumber(line.quantity, data.lang), xQty, ty, { align: 'right' });
    text(money(line.unit), xUnit, ty, { align: 'right' });
    if (totals.hasTax) text(`${formatNumber(line.rate, data.lang)} %`, xTax, ty, { align: 'right' });
    text(money(line.total), xAmount, ty, { align: 'right' });
    y += rowH;
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.2);
    doc.line(M, y, PAGE_W - M, y);
  }

  // --- Totals, right-aligned.
  const rows: [string, string, boolean][] = [];
  if (totals.hasTax) {
    rows.push([L.subtotal, money(totals.subtotal), false]);
    for (const t of totals.taxes) rows.push([`${L.taxLine} ${formatNumber(t.rate, data.lang)} %`, money(t.amount), false]);
  }
  rows.push([(totals.hasTax ? L.total : L.totalNoTax)[data.kind], money(totals.total), true]);
  const totalsH = rows.length * 7 + 6;
  if (y + 6 + totalsH > bottomLimit) newPage();
  y += 6;
  const labelX = PAGE_W - M - 80;
  for (const [label, value, strong] of rows) {
    if (strong) {
      doc.setDrawColor(...INK);
      doc.setLineWidth(0.5);
      doc.line(labelX, y, PAGE_W - M, y);
      y += 2.5;
    }
    text(label, labelX, y, { size: strong ? 11 : 9.5, bold: strong, color: strong ? INK : MUTED });
    text(value, xAmount, y, { size: strong ? 11 : 9.5, bold: strong, align: 'right' });
    y += strong ? 8 : 6;
  }

  // --- Payment method (receipts) and notes.
  const blocks: [string, string][] = [];
  if (data.paymentMethod.trim()) blocks.push([L.paymentMethod, data.paymentMethod.trim()]);
  if (data.notes.trim()) blocks.push([L.notes, data.notes.trim()]);
  for (const [label, value] of blocks) {
    y += 4;
    const lines = value.split('\n').flatMap((p) => (p.trim() ? wrap(p, CONTENT_W, 9.5) : ['']));
    if (y + lineHeight(7.5) + 2 + lineHeight(9.5) > bottomLimit) newPage();
    text(label.toUpperCase(), M, y, { size: 7.5, bold: true, color: MUTED });
    y += lineHeight(7.5) + 1;
    for (const l of lines) {
      if (y + lineHeight(9.5) > bottomLimit) newPage();
      text(l, M, y);
      y += lineHeight(9.5);
    }
  }

  // --- Page numbers, only when the document runs over several pages.
  const pages = doc.getNumberOfPages();
  if (pages > 1) {
    for (let i = 1; i <= pages; i++) {
      doc.setPage(i);
      text(`${L.page} ${i} / ${pages}`, PAGE_W - M, PAGE_H - M + 4, { size: 8, color: MUTED, align: 'right' });
    }
  }
  return doc.output('blob');
}
