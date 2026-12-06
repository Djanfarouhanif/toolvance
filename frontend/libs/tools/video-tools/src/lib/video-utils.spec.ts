import {
  MAX_GIF_SECONDS,
  baseName,
  checkSelection,
  compressedVideoBitrate,
  estimateCompressedBytes,
  formatTime,
  frameTimestamps,
  gifDelays,
  gifSize,
  isVideoFile,
  mp3Bytes,
  originalAudioExtension,
  outputName,
  parseTime,
  targetSize,
} from './video-utils';

describe('parseTime', () => {
  it.each([
    ['75', 75],
    ['75.5', 75.5],
    ['1:15', 75],
    ['01:15.5', 75.5],
    ['1:15,5', 75.5],
    ['1:02:03', 3723],
    [' 0:00.0 ', 0],
  ])('reads %s', (text, seconds) => expect(parseTime(text)).toBeCloseTo(seconds, 6));

  it.each(['', 'abc', '1:60', '1:2:3:4', '-5', '1.5:20', '1::2'])('refuses %s', (text) => expect(parseTime(text)).toBeNull());
});

describe('formatTime', () => {
  it('shows minutes, seconds and tenths', () => {
    expect(formatTime(0)).toBe('0:00.0');
    expect(formatTime(75.25)).toBe('1:15.2');
    expect(formatTime(3723)).toBe('1:02:03.0');
  });

  it('rounds down so the time never exceeds the real one', () => {
    expect(formatTime(9.99)).toBe('0:09.9');
  });

  it('round-trips through parseTime', () => {
    for (const s of [0, 1.5, 59.9, 60, 61.3, 3599.9, 3600]) expect(parseTime(formatTime(s))).toBeCloseTo(s, 6);
  });
});

describe('checkSelection', () => {
  it('accepts a valid range', () => {
    expect(checkSelection('0:10', '0:20', 60)).toEqual({ ok: true, start: 10, end: 20 });
  });

  it('accepts an end shown rounded down to the tenth, and clamps it', () => {
    expect(checkSelection('0', formatTime(12.345), 12.345)).toEqual({ ok: true, start: 0, end: 12.3 });
    expect(checkSelection('0', '12.4', 12.345)).toEqual({ ok: true, start: 0, end: 12.345 });
  });

  it.each([
    ['x', '10', 'syntax'],
    ['20', '10', 'order'],
    ['10', '10', 'order'],
    ['70', '80', 'beyond'],
    ['0', '61', 'beyond'],
    ['10', '10.05', 'too-short'],
  ])('start %s / end %s → %s', (start, end, error) => {
    expect(checkSelection(start, end, 60)).toEqual({ ok: false, error });
  });

  it('enforces a maximum length (GIF)', () => {
    expect(checkSelection('0', '25', 60, MAX_GIF_SECONDS)).toEqual({ ok: false, error: 'too-long' });
    expect(checkSelection('0', '20', 60, MAX_GIF_SECONDS).ok).toBe(true);
  });
});

describe('targetSize', () => {
  it('keeps the original size, made even', () => {
    expect(targetSize(1921, 1081, 'original')).toEqual({ width: 1922, height: 1082 });
  });

  it('scales the shorter side, landscape and portrait', () => {
    expect(targetSize(1920, 1080, 720)).toEqual({ width: 1280, height: 720 });
    expect(targetSize(1080, 1920, 720)).toEqual({ width: 720, height: 1280 });
  });

  it('never upscales', () => {
    expect(targetSize(640, 360, 720)).toEqual({ width: 640, height: 360 });
  });
});

describe('compressedVideoBitrate', () => {
  it('is lower for stronger compression', () => {
    const strong = compressedVideoBitrate('strong', 1280, 720, 30, null);
    const balanced = compressedVideoBitrate('balanced', 1280, 720, 30, null);
    const light = compressedVideoBitrate('light', 1280, 720, 30, null);
    expect(strong).toBeLessThan(balanced);
    expect(balanced).toBeLessThan(light);
  });

  it('never exceeds a share of the source bitrate, so the file shrinks', () => {
    expect(compressedVideoBitrate('light', 1920, 1080, 30, 1_000_000)).toBe(750_000);
  });

  it('has a floor and ignores bad frame rates', () => {
    expect(compressedVideoBitrate('strong', 160, 90, 30, 100_000)).toBe(150_000);
    expect(compressedVideoBitrate('balanced', 1280, 720, Infinity, null)).toBe(compressedVideoBitrate('balanced', 1280, 720, 30, null));
  });
});

describe('estimateCompressedBytes', () => {
  it('converts bits per second over the duration to bytes', () => {
    expect(estimateCompressedBytes(800_000, 0, 10)).toBe(1_020_000);
  });
});

describe('GIF helpers', () => {
  it('never makes a GIF wider than the video and keeps the ratio', () => {
    expect(gifSize(1920, 1080, 480)).toEqual({ width: 480, height: 270 });
    expect(gifSize(300, 200, 640)).toEqual({ width: 300, height: 200 });
    expect(gifSize(1080, 1920, 320)).toEqual({ width: 320, height: 568 });
  });

  it('spreads frames evenly over the selection', () => {
    expect(frameTimestamps(1, 2, 10)).toHaveLength(10);
    expect(frameTimestamps(1, 2, 10)[9]).toBeCloseTo(1.9, 6);
    expect(frameTimestamps(0, 0.01, 10)).toEqual([0]);
  });

  it('keeps the total duration exact with centisecond delays', () => {
    const delays = gifDelays(15, 15);
    expect(delays.every((d) => d % 10 === 0)).toBe(true);
    expect(delays.reduce((a, b) => a + b, 0)).toBe(1000);
    expect(gifDelays(10, 10)).toEqual(Array(10).fill(100));
  });
});

describe('file names', () => {
  it('recognises videos by type or extension', () => {
    expect(isVideoFile({ name: 'a.bin', type: 'video/mp4' })).toBe(true);
    expect(isVideoFile({ name: 'clip.MOV', type: '' })).toBe(true);
    expect(isVideoFile({ name: 'photo.jpg', type: 'image/jpeg' })).toBe(false);
  });

  it('builds download names', () => {
    expect(outputName(baseName('Holiday 2026.MOV'), 'cut', '.mp4')).toBe('Holiday 2026-cut.mp4');
    expect(baseName('.mp4')).toBe('video');
  });
});

describe('audio helpers', () => {
  it.each([
    ['aac', 'm4a'],
    ['mp3', 'mp3'],
    ['opus', 'opus'],
    ['vorbis', 'ogg'],
    ['flac', 'flac'],
    ['pcm-s16', 'wav'],
    ['ac3', null],
    [null, null],
  ])('copies %s into .%s', (codec, ext) => expect(originalAudioExtension(codec)).toBe(ext));

  it('computes the size of a constant-bitrate MP3', () => {
    expect(mp3Bytes(192, 60)).toBe(1_440_000);
  });
});
