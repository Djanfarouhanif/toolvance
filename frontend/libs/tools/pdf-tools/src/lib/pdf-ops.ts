/**
 * PDF operations for the PDF tools (merge, split, rotate, images to PDF).
 * Everything runs in the browser with pdf-lib: files are never uploaded.
 * The component loads this module on demand, so pdf-lib stays out of other pages.
 */
import { EncryptedPDFError, PDFDocument, degrees } from '@cantoo/pdf-lib';
import {
  Angle,
  Margin,
  PageFormat,
  PageRange,
  PdfImage,
  PdfToolError,
  SplitMode,
  SplitPart,
  normalizeAngle,
  placeImage,
  rangeIndices,
  rangeLabel,
} from './pdf-utils';

export * from './pdf-utils';

/** Opens a PDF, turning library errors into the three cases the UI explains. */
export async function loadPdf(bytes: Uint8Array): Promise<PDFDocument> {
  let doc: PDFDocument;
  try {
    doc = await PDFDocument.load(bytes, { updateMetadata: false });
  } catch (e) {
    throw new PdfToolError(e instanceof EncryptedPDFError ? 'encrypted' : 'invalid');
  }
  if (doc.isEncrypted) throw new PdfToolError('encrypted');
  if (doc.getPageCount() === 0) throw new PdfToolError('empty');
  return doc;
}

// ---------------------------------------------------------------------------
// Operations
// ---------------------------------------------------------------------------

export async function mergePdfs(sources: Uint8Array[]): Promise<{ bytes: Uint8Array; pages: number }> {
  const out = await PDFDocument.create();
  for (const src of sources) {
    const doc = await loadPdf(src);
    const pages = await out.copyPages(doc, doc.getPageIndices());
    for (const page of pages) out.addPage(page);
  }
  return { bytes: await out.save(), pages: out.getPageCount() };
}

/** A new PDF made of the given 0-based pages of `doc`, in that order. */
export async function extractPages(doc: PDFDocument, indices: number[]): Promise<Uint8Array> {
  const out = await PDFDocument.create();
  const pages = await out.copyPages(doc, indices);
  for (const page of pages) out.addPage(page);
  return out.save();
}

export async function splitPdf(src: Uint8Array, mode: SplitMode, ranges: PageRange[]): Promise<SplitPart[]> {
  const doc = await loadPdf(src);
  const count = doc.getPageCount();
  if (mode === 'extract') {
    const label = ranges.map(rangeLabel).join('_');
    return [{ label: `pages-${label}`, bytes: await extractPages(doc, rangeIndices(ranges)) }];
  }
  const groups = mode === 'every' ? Array.from({ length: count }, (_, i) => ({ start: i + 1, end: i + 1 })) : ranges;
  const width = String(count).length;
  const parts: SplitPart[] = [];
  for (const r of groups) {
    const label = mode === 'every' ? `page-${String(r.start).padStart(width, '0')}` : `pages-${rangeLabel(r)}`;
    parts.push({ label, bytes: await extractPages(doc, rangeIndices([r])) });
  }
  return parts;
}

/** Rotates the given 0-based pages (all pages when `indices` is null) clockwise by `angle`. */
export async function rotatePdf(src: Uint8Array, angle: Angle, indices: number[] | null): Promise<{ bytes: Uint8Array; rotated: number }> {
  const doc = await loadPdf(src);
  const pages = doc.getPages();
  const targets = indices ? [...new Set(indices)] : pages.map((_, i) => i);
  for (const i of targets) {
    const page = pages[i];
    page.setRotation(degrees(normalizeAngle(page.getRotation().angle + angle)));
  }
  return { bytes: await doc.save(), rotated: targets.length };
}

export async function imagesToPdf(images: PdfImage[], format: PageFormat, margin: Margin): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  for (const img of images) {
    let embedded;
    try {
      embedded = img.kind === 'jpg' ? await doc.embedJpg(img.bytes) : await doc.embedPng(img.bytes);
    } catch {
      throw new PdfToolError('invalid');
    }
    const p = placeImage(embedded.width, embedded.height, format, margin);
    const page = doc.addPage([p.pageWidth, p.pageHeight]);
    page.drawImage(embedded, { x: p.x, y: p.y, width: p.width, height: p.height });
  }
  return doc.save();
}

