export const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export type AcceptedType = (typeof ACCEPTED_TYPES)[number];
export type OutputFormat = 'image/jpeg' | 'image/webp' | 'image/png';

export const MAX_FILE_BYTES = 20 * 1024 * 1024;
/** Guard against decompression bombs (e.g. 20000×20000 PNG = 1.6 GB of pixels). */
export const MAX_PIXELS = 50_000_000;

export type ValidationError = 'type' | 'size' | null;

export function validateFile(file: { type: string; size: number }): ValidationError {
  if (!(ACCEPTED_TYPES as readonly string[]).includes(file.type)) return 'type';
  if (file.size > MAX_FILE_BYTES) return 'size';
  return null;
}

/** Target dimensions: proportional downscale to maxWidth, never upscaling. */
export function targetSize(width: number, height: number, maxWidth?: number | null): { width: number; height: number } {
  if (!maxWidth || maxWidth <= 0 || width <= maxWidth) return { width, height };
  const ratio = maxWidth / width;
  return { width: Math.round(maxWidth), height: Math.max(1, Math.round(height * ratio)) };
}

/** Positive = bytes saved. */
export function savings(original: number, compressed: number): number {
  if (original <= 0) return 0;
  return ((original - compressed) / original) * 100;
}

export function outputExtension(format: OutputFormat): string {
  return format === 'image/jpeg' ? 'jpg' : format === 'image/webp' ? 'webp' : 'png';
}

export function outputName(originalName: string, format: OutputFormat): string {
  const base = originalName.replace(/\.[^.]+$/, '').replace(/[^\p{L}\p{N}._-]+/gu, '-').slice(0, 80) || 'image';
  return `${base}-compressed.${outputExtension(format)}`;
}

export interface CompressOptions {
  format: OutputFormat;
  /** 0.1 – 1, ignored for PNG. */
  quality: number;
  maxWidth?: number | null;
}

export interface CompressResult {
  blob: Blob;
  width: number;
  height: number;
  /** The browser could not encode the requested format and fell back to PNG. */
  formatFallback: boolean;
}

/** Re-encodes an image with the Canvas API. Browser only; strips EXIF metadata. */
export async function compressImage(file: Blob, options: CompressOptions): Promise<CompressResult> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  try {
    if (bitmap.width * bitmap.height > MAX_PIXELS) throw new Error('too-many-pixels');
    const { width, height } = targetSize(bitmap.width, bitmap.height, options.maxWidth);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('canvas-unavailable');
    if (options.format === 'image/jpeg') {
      // JPEG has no transparency: paint transparent areas white instead of black.
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
    }
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bitmap, 0, 0, width, height);
    const quality = Math.min(1, Math.max(0.1, options.quality));
    const blob = await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('encode-failed'))), options.format, quality),
    );
    return { blob, width, height, formatFallback: blob.type !== options.format };
  } finally {
    bitmap.close();
  }
}
