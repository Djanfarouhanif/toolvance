// Pure helpers for the video tools: no browser API, no media library, so they
// can be unit-tested and imported by the component without loading Mediabunny.

/** Largest accepted video. The source is read lazily, but the result is built in memory. */
export const MAX_VIDEO_BYTES = 1024 * 1024 * 1024;
/** Longest GIF: beyond this, files get huge and encoding takes too long on phones. */
export const MAX_GIF_SECONDS = 20;
/** Shortest clip that can be cut. */
export const MIN_CLIP_SECONDS = 0.1;

export type CompressLevel = 'strong' | 'balanced' | 'light';
/** Target size of the SHORTER side of the picture, or the original size. */
export type Resolution = 'original' | 1080 | 720 | 480;
export type GifWidth = 320 | 480 | 640;
export type GifFps = 10 | 15;
/** Extract audio: MP3 (re-encoded), the original track copied as is, or uncompressed WAV. */
export type AudioFormat = 'mp3' | 'original' | 'wav';
export type Mp3Bitrate = 128 | 192 | 320;

export type VideoErrorCode = 'unsupported' | 'no-video' | 'no-audio' | 'undecodable' | 'no-encoder' | 'too-large' | 'unknown';

export class VideoToolError extends Error {
  constructor(readonly code: VideoErrorCode) {
    super(code);
    this.name = 'VideoToolError';
  }
}

/** What the tools need to know about a video once it has been opened. */
export interface VideoInfo {
  duration: number;
  /** Display size, after rotation metadata. */
  width: number;
  height: number;
  hasAudio: boolean;
  /** Codec of the main audio track ("aac", "opus"…), null when there is none or it is unknown. */
  audioCodec: string | null;
  /** Average frame rate, when it could be measured. */
  fps: number | null;
  /** Average video bitrate in bits per second, when it could be measured. */
  videoBitrate: number | null;
}

const VIDEO_EXTENSIONS = /\.(mp4|m4v|mov|webm|mkv|ts|mts|m2ts|ogv)$/i;

/** First filter on the file picker / drop; the real check is done when the file is opened. */
export function isVideoFile(file: Pick<File, 'name' | 'type'>): boolean {
  return file.type.startsWith('video/') || VIDEO_EXTENSIONS.test(file.name);
}

/** File name without its extension, cleaned up for use in a download name. */
export function baseName(name: string): string {
  const base = name.replace(/\.[^.]+$/, '').trim();
  return base || 'video';
}

/** "holiday" + "cut" + "mp4" → "holiday-cut.mp4". */
export function outputName(base: string, suffix: string, extension: string): string {
  return `${base}-${suffix}.${extension.replace(/^\./, '')}`;
}

/**
 * Parses a time typed by the user, in seconds. Accepts "75", "75.5", "1:15",
 * "01:15.5", "1:02:03" and a decimal comma ("1:15,5"). Returns null when the
 * text is not a time.
 */
export function parseTime(text: string): number | null {
  const value = text.trim().replace(',', '.');
  if (!value) return null;
  const parts = value.split(':');
  if (parts.length > 3) return null;
  let total = 0;
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    const last = i === parts.length - 1;
    // Only the seconds may have decimals; minutes and seconds after a colon stay below 60.
    if (!(last ? /^\d+(\.\d+)?$/ : /^\d+$/).test(part)) return null;
    const n = Number(part);
    if (i > 0 && n >= 60) return null;
    total = total * 60 + n;
  }
  return total;
}

/** 75.25 → "1:15.2"; 3723 → "1:02:03.0". Always one decimal, rounded down so it never exceeds the real time. */
export function formatTime(seconds: number): string {
  const tenths = Math.max(0, Math.floor(seconds * 10 + 1e-6));
  const s = Math.floor(tenths / 10) % 60;
  const m = Math.floor(tenths / 600) % 60;
  const h = Math.floor(tenths / 36000);
  const sec = `${String(s).padStart(2, '0')}.${tenths % 10}`;
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}

export type SelectionError = 'syntax' | 'order' | 'beyond' | 'too-short' | 'too-long';

export type Selection = { ok: true; start: number; end: number } | { ok: false; error: SelectionError };

/** Checks a start / end pair typed by the user against the video duration. */
export function checkSelection(startText: string, endText: string, duration: number, maxLength = Infinity): Selection {
  const start = parseTime(startText);
  const end = parseTime(endText);
  if (start === null || end === null) return { ok: false, error: 'syntax' };
  // The end field shows the duration rounded down to a tenth: accept anything up to the real end.
  if (start >= duration || end > duration + 0.1) return { ok: false, error: 'beyond' };
  if (end <= start) return { ok: false, error: 'order' };
  if (end - start < MIN_CLIP_SECONDS) return { ok: false, error: 'too-short' };
  if (end - start > maxLength + 0.05) return { ok: false, error: 'too-long' };
  return { ok: true, start, end: Math.min(end, duration) };
}

/** Even pixel size (video encoders need even dimensions), never below 2. */
function even(n: number): number {
  return Math.max(2, Math.round(n / 2) * 2);
}

/**
 * Output size for a resolution choice. The target applies to the shorter side,
 * so a portrait phone video in "720p" becomes 720 pixels wide. Never upscales.
 */
export function targetSize(width: number, height: number, resolution: Resolution): { width: number; height: number } {
  const short = Math.min(width, height);
  if (resolution === 'original' || short <= resolution) return { width: even(width), height: even(height) };
  const scale = resolution / short;
  return { width: even(width * scale), height: even(height * scale) };
}

/** Bits per pixel per frame for each level: the usual range for H.264 at web quality. */
const BITS_PER_PIXEL: Record<CompressLevel, number> = { strong: 0.045, balanced: 0.075, light: 0.11 };
/** Share of the original bitrate the result may use at most, so the file always gets smaller. */
const MAX_SHARE: Record<CompressLevel, number> = { strong: 0.35, balanced: 0.55, light: 0.75 };
const MIN_VIDEO_BITRATE = 150_000;

/** Video bitrate (bits per second) for the compressed file. */
export function compressedVideoBitrate(
  level: CompressLevel,
  width: number,
  height: number,
  fps: number | null,
  sourceBitrate: number | null,
): number {
  const rate = fps && Number.isFinite(fps) && fps > 0 ? Math.min(fps, 60) : 30;
  let bitrate = BITS_PER_PIXEL[level] * width * height * rate;
  if (sourceBitrate && Number.isFinite(sourceBitrate) && sourceBitrate > 0) {
    bitrate = Math.min(bitrate, sourceBitrate * MAX_SHARE[level]);
  }
  return Math.round(Math.max(MIN_VIDEO_BITRATE, bitrate));
}

/** Audio bitrate for the compressed file. */
export function compressedAudioBitrate(level: CompressLevel): number {
  return level === 'strong' ? 64_000 : level === 'balanced' ? 96_000 : 128_000;
}

/** Rough size of the compressed file, in bytes, shown before running. */
export function estimateCompressedBytes(videoBitrate: number, audioBitrate: number, duration: number): number {
  // About 2 % for the container (headers and index).
  return Math.round(((videoBitrate + audioBitrate) * duration) / 8 * 1.02);
}

/** GIF frame size: the requested width (never wider than the video), height from the aspect ratio. */
export function gifSize(videoWidth: number, videoHeight: number, maxWidth: GifWidth): { width: number; height: number } {
  const width = Math.min(maxWidth, videoWidth);
  return { width: even(width), height: even((videoHeight * width) / videoWidth) };
}

/** Timestamps of the frames to capture between start (inclusive) and end (exclusive). */
export function frameTimestamps(start: number, end: number, fps: number): number[] {
  const count = Math.max(1, Math.round((end - start) * fps));
  return Array.from({ length: count }, (_, i) => start + i / fps);
}

/**
 * GIF delays are stored in hundredths of a second, so 15 fps (66.7 ms) cannot
 * be exact. Alternating 60 / 70 ms keeps the total duration right.
 */
export function gifDelays(count: number, fps: number): number[] {
  const delays: number[] = [];
  let elapsed = 0;
  for (let i = 1; i <= count; i++) {
    const next = Math.round((i * 100) / fps) * 10;
    delays.push(next - elapsed);
    elapsed = next;
  }
  return delays;
}

/**
 * File extension for the audio track copied without re-encoding, or null when
 * the codec has no common audio-only file type (the user then picks MP3 or WAV).
 */
export function originalAudioExtension(codec: string | null): string | null {
  if (!codec) return null;
  if (codec === 'aac') return 'm4a';
  if (codec === 'mp3') return 'mp3';
  if (codec === 'opus') return 'opus';
  if (codec === 'vorbis') return 'ogg';
  if (codec === 'flac') return 'flac';
  if (codec.startsWith('pcm-') || codec === 'ulaw' || codec === 'alaw') return 'wav';
  return null;
}

/** Size of an MP3 at a constant bitrate (kbit/s), in bytes. */
export function mp3Bytes(bitrateKbps: number, duration: number): number {
  return Math.round((bitrateKbps * 1000 * duration) / 8);
}
