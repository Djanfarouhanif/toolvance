/**
 * Pure helpers for the PDF tools: limits, file checks, page ranges, layout and names.
 * No dependency on pdf-lib, so the page can use them before the library is loaded.
 */

/** Per-file limit for PDFs. */
export const MAX_PDF_BYTES = 100 * 1024 * 1024;
/** Limit for all files of one operation together. */
export const MAX_TOTAL_BYTES = 250 * 1024 * 1024;
export const MAX_PDF_FILES = 30;
export const MAX_IMAGE_BYTES = 25 * 1024 * 1024;
export const MAX_IMAGES = 60;

export type PdfErrorCode = 'encrypted' | 'invalid' | 'empty';

export class PdfToolError extends Error {
  constructor(readonly code: PdfErrorCode) {
    super(code);
    this.name = 'PdfToolError';
  }
}

export function isPdfFile(file: { name: string; type: string }): boolean {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
}

export type ImageKind = 'jpg' | 'png' | 'webp';

export function imageKind(file: { name: string; type: string }): ImageKind | null {
  const name = file.name.toLowerCase();
  if (file.type === 'image/jpeg' || /\.jpe?g$/.test(name)) return 'jpg';
  if (file.type === 'image/png' || name.endsWith('.png')) return 'png';
  if (file.type === 'image/webp' || name.endsWith('.webp')) return 'webp';
  return null;
}

// ---------------------------------------------------------------------------
// Page ranges: "1-3, 5, 8-" (1-based, inclusive, in the order given)
// ---------------------------------------------------------------------------

export interface PageRange {
  start: number;
  end: number;
}

export type RangeResult = { ok: true; ranges: PageRange[] } | { ok: false; error: 'empty' | 'syntax' | 'out-of-range' };

export function parsePageRanges(input: string, pageCount: number): RangeResult {
  const parts = input
    .split(/[,;]/)
    .map((p) => p.replace(/\s+/g, '').replace(/[–—]/g, '-'))
    .filter(Boolean);
  if (!parts.length) return { ok: false, error: 'empty' };
  const ranges: PageRange[] = [];
  for (const part of parts) {
    const m = /^(\d*)(-?)(\d*)$/.exec(part);
    if (!m || (!m[1] && !m[3]) || (!m[2] && !m[1])) return { ok: false, error: 'syntax' };
    const start = m[1] ? Number(m[1]) : 1;
    const end = m[2] ? (m[3] ? Number(m[3]) : pageCount) : start;
    if (start < 1 || end > pageCount || start > pageCount) return { ok: false, error: 'out-of-range' };
    if (start > end) return { ok: false, error: 'syntax' };
    ranges.push({ start, end });
  }
  return { ok: true, ranges };
}

/** 0-based page indices of the ranges, in order (duplicates kept). */
export function rangeIndices(ranges: PageRange[]): number[] {
  const out: number[] = [];
  for (const r of ranges) for (let p = r.start; p <= r.end; p++) out.push(p - 1);
  return out;
}

export function rangeLabel(r: PageRange): string {
  return r.start === r.end ? `${r.start}` : `${r.start}-${r.end}`;
}

export type SplitMode = 'extract' | 'ranges' | 'every';

export interface SplitPart {
  /** Suffix for the file name, e.g. "pages-1-3". */
  label: string;
  bytes: Uint8Array;
}

export type Angle = 90 | 180 | 270;

export function normalizeAngle(angle: number): number {
  return ((angle % 360) + 360) % 360;
}

// ---------------------------------------------------------------------------
// Images to PDF
// ---------------------------------------------------------------------------

/** Page sizes in points (1/72 inch), as in pdf-lib's PageSizes. */
const A4 = [595.28, 841.89] as const;
const LETTER = [612, 792] as const;

export type PageFormat = 'fit' | 'a4' | 'letter';
export type Margin = 'none' | 'small' | 'large';

const MARGIN_PT: Record<Margin, number> = { none: 0, small: 28.35, large: 56.7 }; // 0, 10 mm, 20 mm

/** An image ready to embed: JPEG or PNG bytes (other formats are converted first). */
export interface PdfImage {
  bytes: Uint8Array;
  kind: 'jpg' | 'png';
}

export interface Placement {
  pageWidth: number;
  pageHeight: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Page size and image box (in points) for an image of w × h pixels. */
export function placeImage(w: number, h: number, format: PageFormat, margin: Margin): Placement {
  const m = MARGIN_PT[margin];
  if (format === 'fit') {
    // One pixel becomes one point; the margin is added around the image.
    return { pageWidth: w + 2 * m, pageHeight: h + 2 * m, x: m, y: m, width: w, height: h };
  }
  const [short, long] = format === 'a4' ? A4 : LETTER;
  const landscape = w > h;
  const pageWidth = landscape ? long : short;
  const pageHeight = landscape ? short : long;
  const boxW = pageWidth - 2 * m;
  const boxH = pageHeight - 2 * m;
  const scale = Math.min(boxW / w, boxH / h, 1);
  const width = w * scale;
  const height = h * scale;
  return { pageWidth, pageHeight, x: (pageWidth - width) / 2, y: (pageHeight - height) / 2, width, height };
}

/**
 * EXIF orientation (1-8) of a JPEG, 1 when absent. Cameras store rotated photos
 * "sideways" with this flag; pdf-lib ignores it, so such images are redrawn upright first.
 */
export function jpegOrientation(bytes: Uint8Array): number {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.byteLength < 4 || view.getUint16(0) !== 0xffd8) return 1;
  let offset = 2;
  while (offset + 4 <= view.byteLength) {
    const marker = view.getUint16(offset);
    if ((marker & 0xff00) !== 0xff00) return 1;
    const size = view.getUint16(offset + 2);
    if (marker === 0xffe1 && offset + 10 <= view.byteLength && view.getUint32(offset + 4) === 0x45786966) {
      // "Exif\0\0" then a TIFF header.
      const tiff = offset + 10;
      if (tiff + 8 > view.byteLength) return 1;
      const little = view.getUint16(tiff) === 0x4949;
      const ifd = tiff + view.getUint32(tiff + 4, little);
      if (ifd + 2 > view.byteLength) return 1;
      const entries = view.getUint16(ifd, little);
      for (let i = 0; i < entries; i++) {
        const entry = ifd + 2 + i * 12;
        if (entry + 12 > view.byteLength) return 1;
        if (view.getUint16(entry, little) === 0x0112) {
          const value = view.getUint16(entry + 8, little);
          return value >= 1 && value <= 8 ? value : 1;
        }
      }
      return 1;
    }
    if (marker === 0xffda) return 1; // image data starts: no EXIF before it
    offset += 2 + size;
  }
  return 1;
}

// ---------------------------------------------------------------------------
// File names
// ---------------------------------------------------------------------------

export function baseName(name: string): string {
  const base = name.replace(/\.[^.]+$/, '').replace(/[\\/:*?"<>|]+/g, '-').trim();
  return base || 'document';
}

export function pdfName(base: string, suffix?: string): string {
  return suffix ? `${base}-${suffix}.pdf` : `${base}.pdf`;
}
