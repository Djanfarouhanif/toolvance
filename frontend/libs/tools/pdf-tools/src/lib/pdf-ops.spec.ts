import { PDFDocument } from '@cantoo/pdf-lib';
import {
  PdfToolError,
  baseName,
  imageKind,
  imagesToPdf,
  isPdfFile,
  jpegOrientation,
  loadPdf,
  mergePdfs,
  normalizeAngle,
  parsePageRanges,
  pdfName,
  placeImage,
  rangeIndices,
  rotatePdf,
  splitPdf,
} from './pdf-ops';

/** A PDF whose pages have widths 100, 101, 102… so they can be told apart. */
async function makePdf(pages: number, firstWidth = 100): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pages; i++) doc.addPage([firstWidth + i, 200]);
  return doc.save();
}

async function widths(bytes: Uint8Array): Promise<number[]> {
  const doc = await PDFDocument.load(bytes);
  return doc.getPages().map((p) => Math.round(p.getWidth()));
}

// 1×1 PNG (red pixel).
const PNG = Uint8Array.from(
  atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg=='),
  (c) => c.charCodeAt(0),
);

/** Minimal JPEG header with an EXIF orientation tag (not a decodable image). */
function exifJpeg(orientation: number, little: boolean): Uint8Array {
  const tiff = new DataView(new ArrayBuffer(26));
  tiff.setUint16(0, little ? 0x4949 : 0x4d4d);
  tiff.setUint16(2, 42, little);
  tiff.setUint32(4, 8, little);
  tiff.setUint16(8, 1, little); // one entry
  tiff.setUint16(10, 0x0112, little);
  tiff.setUint16(12, 3, little); // SHORT
  tiff.setUint32(14, 1, little);
  tiff.setUint16(18, orientation, little);
  const exif = new Uint8Array([0x45, 0x78, 0x69, 0x66, 0, 0, ...new Uint8Array(tiff.buffer)]);
  const size = exif.length + 2;
  return new Uint8Array([0xff, 0xd8, 0xff, 0xe1, size >> 8, size & 0xff, ...exif, 0xff, 0xda, 0, 2]);
}

describe('file checks', () => {
  it('recognises PDFs and images by type or extension', () => {
    expect(isPdfFile({ name: 'a.PDF', type: '' })).toBe(true);
    expect(isPdfFile({ name: 'a', type: 'application/pdf' })).toBe(true);
    expect(isPdfFile({ name: 'a.docx', type: 'application/msword' })).toBe(false);
    expect(imageKind({ name: 'x.JPEG', type: '' })).toBe('jpg');
    expect(imageKind({ name: 'x', type: 'image/png' })).toBe('png');
    expect(imageKind({ name: 'x.webp', type: '' })).toBe('webp');
    expect(imageKind({ name: 'x.gif', type: 'image/gif' })).toBeNull();
  });

  it('builds safe file names', () => {
    expect(baseName('Mon contrat.final.pdf')).toBe('Mon contrat.final');
    expect(baseName('a/b:c.pdf')).toBe('a-b-c');
    expect(baseName('.pdf')).toBe('document');
    expect(pdfName('cv', 'pages-1-3')).toBe('cv-pages-1-3.pdf');
    expect(pdfName('merged')).toBe('merged.pdf');
  });
});

describe('parsePageRanges', () => {
  it('parses single pages, ranges and open ranges in order', () => {
    const r = parsePageRanges(' 5, 1-3 ; 8- , -2 ', 10);
    expect(r).toEqual({ ok: true, ranges: [{ start: 5, end: 5 }, { start: 1, end: 3 }, { start: 8, end: 10 }, { start: 1, end: 2 }] });
  });

  it('accepts en and em dashes', () => {
    expect(parsePageRanges('2–4', 5)).toEqual({ ok: true, ranges: [{ start: 2, end: 4 }] });
  });

  it('rejects empty, malformed and out-of-range input', () => {
    expect(parsePageRanges(' , ', 5)).toEqual({ ok: false, error: 'empty' });
    expect(parsePageRanges('a', 5)).toEqual({ ok: false, error: 'syntax' });
    expect(parsePageRanges('-', 5)).toEqual({ ok: false, error: 'syntax' });
    expect(parsePageRanges('4-2', 5)).toEqual({ ok: false, error: 'syntax' });
    expect(parsePageRanges('1-2-3', 5)).toEqual({ ok: false, error: 'syntax' });
    expect(parsePageRanges('0', 5)).toEqual({ ok: false, error: 'out-of-range' });
    expect(parsePageRanges('3-6', 5)).toEqual({ ok: false, error: 'out-of-range' });
    expect(parsePageRanges('6-', 5)).toEqual({ ok: false, error: 'out-of-range' });
  });

  it('expands ranges to 0-based indices', () => {
    expect(rangeIndices([{ start: 3, end: 4 }, { start: 1, end: 1 }])).toEqual([2, 3, 0]);
  });
});

describe('PDF operations', () => {
  it('merges documents in the given order', async () => {
    const out = await mergePdfs([await makePdf(2, 100), await makePdf(3, 300)]);
    expect(out.pages).toBe(5);
    expect(await widths(out.bytes)).toEqual([100, 101, 300, 301, 302]);
  });

  it('extracts selected pages into one file', async () => {
    const src = await makePdf(6);
    const ranges = parsePageRanges('5, 1-2', 6);
    if (!ranges.ok) throw new Error('bad ranges');
    const parts = await splitPdf(src, 'extract', ranges.ranges);
    expect(parts).toHaveLength(1);
    expect(parts[0].label).toBe('pages-5_1-2');
    expect(await widths(parts[0].bytes)).toEqual([104, 100, 101]);
  });

  it('splits by range and page by page', async () => {
    const src = await makePdf(10);
    const ranges = parsePageRanges('1-3, 4-10', 10);
    if (!ranges.ok) throw new Error('bad ranges');
    const byRange = await splitPdf(src, 'ranges', ranges.ranges);
    expect(byRange.map((p) => p.label)).toEqual(['pages-1-3', 'pages-4-10']);
    expect(await widths(byRange[1].bytes)).toHaveLength(7);
    const every = await splitPdf(src, 'every', []);
    expect(every).toHaveLength(10);
    expect(every[0].label).toBe('page-01');
    expect(every[9].label).toBe('page-10');
    expect(await widths(every[9].bytes)).toEqual([109]);
  });

  it('rotates all or selected pages, adding to the existing rotation', async () => {
    expect(normalizeAngle(-90)).toBe(270);
    expect(normalizeAngle(450)).toBe(90);
    const src = await makePdf(3);
    const all = await rotatePdf(src, 90, null);
    expect(all.rotated).toBe(3);
    const again = await rotatePdf(all.bytes, 270, [0, 0, 2]);
    expect(again.rotated).toBe(2);
    const doc = await PDFDocument.load(again.bytes);
    expect(doc.getPages().map((p) => p.getRotation().angle)).toEqual([0, 90, 0]);
  });

  it('reports unreadable files', async () => {
    await expect(loadPdf(new TextEncoder().encode('not a pdf'))).rejects.toBeInstanceOf(PdfToolError);
    await expect(loadPdf(new TextEncoder().encode('not a pdf'))).rejects.toMatchObject({ code: 'invalid' });
  });

  it('builds a PDF from images', async () => {
    const bytes = await imagesToPdf(
      [
        { bytes: PNG, kind: 'png' },
        { bytes: PNG, kind: 'png' },
      ],
      'a4',
      'small',
    );
    const doc = await PDFDocument.load(bytes);
    expect(doc.getPageCount()).toBe(2);
    expect(Math.round(doc.getPage(0).getWidth())).toBe(595);
  });

  it('rejects broken image data', async () => {
    await expect(imagesToPdf([{ bytes: new Uint8Array([1, 2, 3]), kind: 'jpg' }], 'fit', 'none')).rejects.toMatchObject({ code: 'invalid' });
  });
});

describe('placeImage', () => {
  it('uses the image size for "fit", plus margins', () => {
    expect(placeImage(800, 600, 'fit', 'none')).toEqual({ pageWidth: 800, pageHeight: 600, x: 0, y: 0, width: 800, height: 600 });
    const p = placeImage(800, 600, 'fit', 'small');
    expect(p.pageWidth).toBeCloseTo(856.7);
    expect(p.x).toBeCloseTo(28.35);
  });

  it('fits and centres the image on A4, landscape for wide images, never enlarging', () => {
    const wide = placeImage(4000, 2000, 'a4', 'none');
    expect(Math.round(wide.pageWidth)).toBe(842);
    expect(Math.round(wide.pageHeight)).toBe(595);
    expect(Math.round(wide.width)).toBe(842);
    expect(Math.round(wide.y)).toBe(87);
    const small = placeImage(100, 50, 'letter', 'large');
    expect(small.width).toBe(100);
    expect(small.x).toBeCloseTo((792 - 100) / 2);
  });
});

describe('jpegOrientation', () => {
  it('reads the EXIF orientation in both byte orders', () => {
    expect(jpegOrientation(exifJpeg(6, false))).toBe(6);
    expect(jpegOrientation(exifJpeg(8, true))).toBe(8);
  });

  it('defaults to 1 without EXIF or for other data', () => {
    expect(jpegOrientation(new Uint8Array([0xff, 0xd8, 0xff, 0xda, 0, 2]))).toBe(1);
    expect(jpegOrientation(PNG)).toBe(1);
    expect(jpegOrientation(new Uint8Array())).toBe(1);
    expect(jpegOrientation(exifJpeg(9, false))).toBe(1);
  });
});
