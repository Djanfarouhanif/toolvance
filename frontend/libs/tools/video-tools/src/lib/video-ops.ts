// gifenc ships no typings; this ambient declaration must reach every program that compiles this file.
// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./gifenc.d.ts" />
// Video processing, loaded on demand by the component (Mediabunny is about
// 400 KB). Everything runs in the browser with WebCodecs: no upload. Only the
// MP3 encoder (LAME compiled to WebAssembly) is loaded separately, when needed.
import { GIFEncoder, applyPalette, quantize } from 'gifenc';
import {
  ALL_FORMATS,
  BlobSource,
  BufferTarget,
  CanvasSink,
  Conversion,
  ConversionCanceledError,
  type AudioCodec,
  type DiscardedTrack,
  FlacOutputFormat,
  Input,
  type InputVideoTrack,
  MatroskaInputFormat,
  MkvOutputFormat,
  Mp3OutputFormat,
  Mp4OutputFormat,
  OggOutputFormat,
  Output,
  type OutputFormat,
  Quality,
  type VideoCodec,
  WavOutputFormat,
  WebMOutputFormat,
  canEncodeAudio,
  getFirstEncodableAudioCodec,
  getFirstEncodableVideoCodec,
} from 'mediabunny';
import {
  AudioFormat,
  CompressLevel,
  GifFps,
  GifWidth,
  Mp3Bitrate,
  Resolution,
  VideoInfo,
  VideoToolError,
  compressedAudioBitrate,
  compressedVideoBitrate,
  frameTimestamps,
  gifDelays,
  gifSize,
  originalAudioExtension,
  targetSize,
} from './video-utils';

export interface VideoResult {
  blob: Blob;
  /** Without the dot, e.g. "mp4". */
  extension: string;
  /** The audio track could not be kept (no encoder for it in this browser). */
  audioDropped: boolean;
}

export type Progress = (ratio: number) => void;

/** Thrown when the user cancels; the component ignores it. */
export class CanceledError extends Error {
  constructor() {
    super('canceled');
  }
}

/** True when the browser can decode and encode video (WebCodecs). */
export function supportsWebCodecs(): boolean {
  return typeof VideoDecoder !== 'undefined' && typeof VideoEncoder !== 'undefined';
}

function open(file: Blob): Input {
  return new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
}

async function videoTrack(input: Input): Promise<InputVideoTrack> {
  let readable = false;
  try {
    readable = await input.canRead();
  } catch {
    readable = false;
  }
  if (!readable) throw new VideoToolError('unsupported');
  const track = await input.getPrimaryVideoTrack();
  if (!track) throw new VideoToolError('no-video');
  return track;
}

/** Opens a video and reads what the tools need. Throws a VideoToolError. */
export async function probeVideo(file: Blob): Promise<VideoInfo> {
  const input = open(file);
  try {
    const track = await videoTrack(input);
    const [duration, width, height, audio] = await Promise.all([
      input.computeDuration(),
      track.getDisplayWidth(),
      track.getDisplayHeight(),
      input.getPrimaryAudioTrack(),
    ]);
    if (!(duration > 0) || !width || !height) throw new VideoToolError('unsupported');
    // Sampling 200 packets is enough for an average and stays fast on long files.
    const stats = await track.computePacketStats(200).catch(() => null);
    const finite = (n: number | undefined) => (n !== undefined && Number.isFinite(n) && n > 0 ? n : null);
    return {
      duration,
      width,
      height,
      hasAudio: !!audio,
      audioCodec: audio ? await audio.getCodec().catch(() => null) : null,
      fps: finite(stats?.averagePacketRate),
      videoBitrate: finite(stats?.averageBitrate),
    };
  } catch (e) {
    throw e instanceof VideoToolError ? e : new VideoToolError('unsupported');
  } finally {
    input.dispose();
  }
}

/** Runs a configured conversion with progress and cancellation, then builds the file. */
async function run(
  conversion: Conversion,
  target: BufferTarget,
  format: OutputFormat,
  onProgress: Progress,
  signal: AbortSignal,
): Promise<VideoResult> {
  if (!conversion.isValid) throw new VideoToolError(reasonOf(conversion.discardedTracks));
  const audioDropped = conversion.discardedTracks.some(
    (d) => d.track.type === 'audio' && d.reason !== 'discarded_by_user' && d.reason !== 'max_track_count_reached',
  );
  // Cancel may have been clicked while the conversion was being prepared.
  if (signal.aborted) throw new CanceledError();
  conversion.onProgress = (p) => onProgress(p);
  const abort = () => void conversion.cancel();
  signal.addEventListener('abort', abort);
  try {
    await conversion.execute();
    if (signal.aborted) throw new CanceledError();
  } catch (e) {
    if (e instanceof ConversionCanceledError || signal.aborted) throw new CanceledError();
    if (e instanceof RangeError) throw new VideoToolError('too-large');
    throw new VideoToolError('unknown');
  } finally {
    signal.removeEventListener('abort', abort);
  }
  if (!target.buffer) throw new VideoToolError('unknown');
  return {
    blob: new Blob([target.buffer], { type: format.mimeType }),
    extension: format.fileExtension.replace(/^\./, ''),
    audioDropped,
  };
}

function reasonOf(discarded: DiscardedTrack[]): 'undecodable' | 'no-encoder' | 'unsupported' {
  const video = discarded.find((d) => d.track.type === 'video');
  if (video?.reason === 'undecodable_source_codec') return 'undecodable';
  if (video?.reason === 'no_encodable_target_codec') return 'no-encoder';
  return 'unsupported';
}

/**
 * Cuts a part of a video. Packets are copied without re-encoding whenever
 * possible (fast and lossless); only the frames that cannot be copied at an
 * exact cut point are re-encoded. The container is kept: MP4 / MOV give MP4,
 * WebM gives WebM.
 */
export async function cutVideo(
  file: Blob,
  options: { start: number; end: number; mute: boolean },
  onProgress: Progress,
  signal: AbortSignal,
): Promise<VideoResult> {
  const input = open(file);
  try {
    await videoTrack(input);
    const format = await outputFormatFor(input);
    const target = new BufferTarget();
    const output = new Output({ format, target });
    const conversion = await Conversion.init({
      input,
      output,
      tracks: 'primary',
      trim: { start: options.start, end: options.end },
      audio: options.mute ? { discard: true } : undefined,
      showWarnings: false,
    });
    return await run(conversion, target, format, onProgress, signal);
  } finally {
    input.dispose();
  }
}

/** Same family of container as the input, so tracks can be copied as they are. */
async function outputFormatFor(input: Input): Promise<OutputFormat> {
  const format = await input.getFormat();
  if (!(format instanceof MatroskaInputFormat)) return new Mp4OutputFormat({ fastStart: 'in-memory' });
  const webm = new WebMOutputFormat();
  const codecs = await Promise.all((await input.getTracks()).map((t) => t.getCodec()));
  const fits = codecs.every((c) => c === null || webm.getSupportedCodecs().includes(c));
  return fits ? webm : new MkvOutputFormat();
}

/**
 * Re-encodes a video at a lower bitrate, optionally at a smaller resolution.
 * The result is an MP4 (H.264 when the browser can encode it).
 */
export async function compressVideo(
  file: Blob,
  info: VideoInfo,
  options: { level: CompressLevel; resolution: Resolution; mute: boolean },
  onProgress: Progress,
  signal: AbortSignal,
): Promise<VideoResult> {
  const input = open(file);
  try {
    await videoTrack(input);
    const { width, height } = targetSize(info.width, info.height, options.resolution);
    // Keep the source bitrate cap proportional when the picture gets smaller.
    const scale = (width * height) / (info.width * info.height);
    const source = info.videoBitrate ? info.videoBitrate * Math.min(1, scale) : null;
    const bitrate = compressedVideoBitrate(options.level, width, height, info.fps, source);
    const format = new Mp4OutputFormat({ fastStart: 'in-memory' });
    const preferred: VideoCodec[] = ['avc', 'hevc', 'vp9', 'av1'];
    const codec = await getFirstEncodableVideoCodec(
      preferred.filter((c) => format.getSupportedVideoCodecs().includes(c)),
      { width, height, bitrate },
    );
    if (!codec) throw new VideoToolError('no-encoder');
    const audioBitrate = compressedAudioBitrate(options.level);
    const audioCodec = options.mute || !info.hasAudio ? null : await getFirstEncodableAudioCodec(['aac', 'opus'], { bitrate: audioBitrate });
    const target = new BufferTarget();
    const output = new Output({ format, target });
    const conversion = await Conversion.init({
      input,
      output,
      tracks: 'primary',
      video: { width, height, fit: 'fill', codec, quality: new Quality({ bitrate }), forceTranscode: true },
      audio: audioCodec ? { codec: audioCodec, quality: new Quality({ bitrate: audioBitrate }), forceTranscode: true } : { discard: true },
      copy: false,
      showWarnings: false,
    });
    const result = await run(conversion, target, format, onProgress, signal);
    return { ...result, audioDropped: result.audioDropped || (!options.mute && info.hasAudio && !audioCodec) };
  } finally {
    input.dispose();
  }
}

/** Turns a part of a video into an animated GIF that loops forever. */
export async function videoToGif(
  file: Blob,
  info: VideoInfo,
  options: { start: number; end: number; width: GifWidth; fps: GifFps },
  onProgress: Progress,
  signal: AbortSignal,
): Promise<VideoResult> {
  const input = open(file);
  try {
    const track = await videoTrack(input);
    if (!(await track.canDecode())) throw new VideoToolError('undecodable');
    const { width, height } = gifSize(info.width, info.height, options.width);
    const sink = new CanvasSink(track, { width, height, fit: 'fill', poolSize: 2 });
    const timestamps = frameTimestamps(options.start, options.end, options.fps);
    const delays = gifDelays(timestamps.length, options.fps);
    const gif = GIFEncoder();
    let index = 0;
    let previous: Uint8Array | null = null;
    let palette: number[][] = [];
    for await (const frame of sink.canvasesAtTimestamps(timestamps)) {
      if (signal.aborted) throw new CanceledError();
      if (frame) {
        const ctx = frame.canvas.getContext('2d') as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
        if (!ctx) throw new VideoToolError('unknown');
        const { data } = ctx.getImageData(0, 0, width, height);
        // One palette per frame: better colours than a global palette for video.
        palette = quantize(data, 256);
        previous = applyPalette(data, palette);
      }
      // A missing frame (before the first one) repeats the previous image.
      if (previous) gif.writeFrame(previous, width, height, { palette, delay: delays[index] });
      index++;
      onProgress(index / timestamps.length);
      // Let the page repaint the progress bar.
      if (index % 4 === 0) await new Promise((resolve) => setTimeout(resolve));
    }
    if (!previous) throw new VideoToolError('undecodable');
    gif.finish();
    const bytes = gif.bytes();
    return { blob: new Blob([bytes as BlobPart], { type: 'image/gif' }), extension: 'gif', audioDropped: false };
  } catch (e) {
    if (e instanceof VideoToolError || e instanceof CanceledError) throw e;
    if (e instanceof RangeError) throw new VideoToolError('too-large');
    throw new VideoToolError('undecodable');
  } finally {
    input.dispose();
  }
}

/**
 * Removes the sound from a video. The image is copied as it is, without
 * re-encoding, so it is fast and lossless; the container is kept.
 */
export async function muteVideo(file: Blob, onProgress: Progress, signal: AbortSignal): Promise<VideoResult> {
  const input = open(file);
  try {
    await videoTrack(input);
    const format = await outputFormatFor(input);
    const target = new BufferTarget();
    const output = new Output({ format, target });
    const conversion = await Conversion.init({
      input,
      output,
      tracks: 'primary',
      audio: { discard: true },
      showWarnings: false,
    });
    return await run(conversion, target, format, onProgress, signal);
  } finally {
    input.dispose();
  }
}

let mp3EncoderReady: Promise<void> | null = null;

/** Browsers cannot encode MP3 natively: load the LAME (WebAssembly) encoder once. */
function ensureMp3Encoder(): Promise<void> {
  mp3EncoderReady ??= (async () => {
    if (await canEncodeAudio('mp3')) return;
    const { registerMp3Encoder } = await import('@mediabunny/mp3-encoder');
    registerMp3Encoder();
  })().catch((e) => {
    mp3EncoderReady = null;
    throw e;
  });
  return mp3EncoderReady;
}

/** Output container for the original audio codec, copied without re-encoding. */
function originalAudioFormat(codec: string | null): { format: OutputFormat; extension: string; mime: string } | null {
  const extension = originalAudioExtension(codec);
  switch (extension) {
    case 'm4a':
      return { format: new Mp4OutputFormat({ fastStart: 'in-memory' }), extension, mime: 'audio/mp4' };
    case 'mp3':
      return { format: new Mp3OutputFormat(), extension, mime: 'audio/mpeg' };
    case 'opus':
      return { format: new OggOutputFormat(), extension, mime: 'audio/ogg' };
    case 'ogg':
      return { format: new OggOutputFormat(), extension, mime: 'audio/ogg' };
    case 'flac':
      return { format: new FlacOutputFormat(), extension, mime: 'audio/flac' };
    case 'wav':
      return { format: new WavOutputFormat(), extension, mime: 'audio/wav' };
    default:
      return null;
  }
}

/**
 * Saves the sound of a video (or of a passage) as an audio file: MP3, the
 * original track copied without loss, or uncompressed WAV.
 */
export async function extractAudio(
  file: Blob,
  info: VideoInfo,
  options: { start: number; end: number; format: AudioFormat; bitrate: Mp3Bitrate },
  onProgress: Progress,
  signal: AbortSignal,
): Promise<VideoResult> {
  if (!info.hasAudio) throw new VideoToolError('no-audio');
  let format: OutputFormat;
  let extension: string;
  let mime: string;
  let codec: AudioCodec | undefined;
  let quality: Quality | undefined;
  if (options.format === 'mp3') {
    try {
      await ensureMp3Encoder();
    } catch {
      throw new VideoToolError('no-encoder');
    }
    format = new Mp3OutputFormat();
    extension = 'mp3';
    mime = 'audio/mpeg';
    codec = 'mp3';
    quality = new Quality({ bitrate: options.bitrate * 1000 });
  } else if (options.format === 'wav') {
    format = new WavOutputFormat();
    extension = 'wav';
    mime = 'audio/wav';
    codec = 'pcm-s16';
  } else {
    const original = originalAudioFormat(info.audioCodec);
    if (!original) throw new VideoToolError('no-encoder');
    ({ format, extension, mime } = original);
  }
  const input = open(file);
  try {
    let readable = false;
    try {
      readable = await input.canRead();
    } catch {
      readable = false;
    }
    if (!readable) throw new VideoToolError('unsupported');
    if (!(await input.getPrimaryAudioTrack())) throw new VideoToolError('no-audio');
    const target = new BufferTarget();
    const output = new Output({ format, target });
    // The whole file: no trim, so a lossless copy keeps every packet.
    const whole = options.start <= 0 && options.end >= info.duration;
    const conversion = await Conversion.init({
      input,
      output,
      tracks: 'primary',
      video: { discard: true },
      audio: codec ? { codec, quality } : {},
      trim: whole ? undefined : { start: options.start, end: options.end },
      showWarnings: false,
    });
    if (!conversion.isValid) {
      const audio = conversion.discardedTracks.find((d) => d.track.type === 'audio');
      throw new VideoToolError(audio?.reason === 'undecodable_source_codec' ? 'undecodable' : 'no-encoder');
    }
    const result = await run(conversion, target, format, onProgress, signal);
    return { blob: new Blob([result.blob], { type: mime }), extension, audioDropped: false };
  } finally {
    input.dispose();
  }
}
