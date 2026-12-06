// Page thumbnails of the PDF a tool has just created, rendered with pdf.js
// (loaded on demand, after the result is ready). Browser only.
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist';

/** The worker is copied to /pdfjs/ by the app build (see apps/main/project.json). */
GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.min.mjs';

export interface PreviewSource {
  bytes: Uint8Array;
  /** Shown under the thumbnails of this file (split: the page range). */
  label?: string;
  /** Pages to render, 1-based. Defaults to all pages, within the overall limit. */
  pages?: number[];
}

export interface Thumbnail {
  url: string;
  /** Page number inside its file, 1-based. */
  page: number;
  label?: string;
  /** Size of the rendered image, to reserve space and keep proportions. */
  width: number;
  height: number;
}

/**
 * Renders up to `max` page thumbnails, in order, `width` CSS pixels wide.
 * Returns the thumbnails and the number of pages left out.
 */
export async function renderThumbnails(
  sources: PreviewSource[],
  max: number,
  width: number,
  signal: AbortSignal,
): Promise<{ thumbs: Thumbnail[]; hidden: number }> {
  const thumbs: Thumbnail[] = [];
  let hidden = 0;
  const scaleFactor = Math.min(2, globalThis.devicePixelRatio || 1);
  for (const source of sources) {
    if (signal.aborted) break;
    // Already full: count the pages left out without opening the file.
    if (thumbs.length >= max && source.pages) {
      hidden += source.pages.length;
      continue;
    }
    // pdf.js transfers the buffer to its worker: give it a copy.
    const task = getDocument({ data: source.bytes.slice() });
    const doc = await task.promise;
    try {
      const pages = source.pages ?? Array.from({ length: doc.numPages }, (_, i) => i + 1);
      for (const n of pages) {
        if (thumbs.length >= max || signal.aborted) {
          hidden++;
          continue;
        }
        const page = await doc.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: (width / base.width) * scaleFactor });
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        await page.render({ canvas, viewport }).promise;
        const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
        page.cleanup();
        if (!blob) continue;
        thumbs.push({
          url: URL.createObjectURL(blob),
          page: n,
          label: source.label,
          width: Math.round(viewport.width / scaleFactor),
          height: Math.round(viewport.height / scaleFactor),
        });
      }
    } finally {
      await task.destroy();
    }
  }
  return { thumbs, hidden };
}
