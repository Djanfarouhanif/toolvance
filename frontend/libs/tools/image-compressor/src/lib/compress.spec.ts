import { MAX_FILE_BYTES, outputName, savings, targetSize, validateFile } from './compress';

describe('image compressor helpers', () => {
  it('validates type and size', () => {
    expect(validateFile({ type: 'image/png', size: 1000 })).toBeNull();
    expect(validateFile({ type: 'image/webp', size: MAX_FILE_BYTES })).toBeNull();
    expect(validateFile({ type: 'image/gif', size: 1000 })).toBe('type');
    expect(validateFile({ type: 'image/heic', size: 1000 })).toBe('type');
    expect(validateFile({ type: 'image/jpeg', size: MAX_FILE_BYTES + 1 })).toBe('size');
  });

  it('downscales proportionally and never upscales', () => {
    expect(targetSize(4000, 3000, 1600)).toEqual({ width: 1600, height: 1200 });
    expect(targetSize(800, 600, 1600)).toEqual({ width: 800, height: 600 });
    expect(targetSize(800, 600, null)).toEqual({ width: 800, height: 600 });
    expect(targetSize(5000, 1, 100)).toEqual({ width: 100, height: 1 });
  });

  it('computes savings', () => {
    expect(savings(1000, 250)).toBe(75);
    expect(savings(1000, 1200)).toBe(-20);
    expect(savings(0, 10)).toBe(0);
  });

  it('builds safe output names', () => {
    expect(outputName('Vacances été 2026.JPG', 'image/webp')).toBe('Vacances-été-2026-compressed.webp');
    expect(outputName('../../etc/passwd.png', 'image/jpeg')).toBe('..-..-etc-passwd-compressed.jpg');
    expect(outputName('.png', 'image/png')).toBe('image-compressed.png');
  });
});
