import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { AdsenseService } from '@toolvance/adsense';
import { AnalyticsService } from '@toolvance/analytics';
import { Lang, ToolId } from '@toolvance/content';
import { IconComponent, downloadBlob, formatBytes } from '@toolvance/shared-ui';
import {
  AudioFormat,
  CompressLevel,
  GifFps,
  GifWidth,
  MAX_GIF_SECONDS,
  MAX_VIDEO_BYTES,
  Mp3Bitrate,
  Resolution,
  SelectionError,
  VideoErrorCode,
  VideoInfo,
  VideoToolError,
  baseName,
  checkSelection,
  compressedAudioBitrate,
  compressedVideoBitrate,
  estimateCompressedBytes,
  formatTime,
  frameTimestamps,
  gifSize,
  isVideoFile,
  mp3Bytes,
  originalAudioExtension,
  outputName,
  targetSize,
} from './video-utils';

/** Mediabunny and the GIF encoder are only downloaded once a video is dropped. */
const loadOps = () => import('./video-ops');

export type VideoToolMode = 'cut' | 'compress' | 'gif' | 'mute' | 'audio';

const TOOL_ID: Record<VideoToolMode, ToolId> = {
  cut: 'video-cutter',
  compress: 'video-compressor',
  gif: 'video-to-gif',
  mute: 'mute-video',
  audio: 'extract-audio',
};

const I18N = {
  en: {
    drop: 'Drop a video here',
    or: 'or',
    choose: 'Choose a video',
    accepted: 'MP4, MOV, WebM or MKV · up to 1 GB',
    local: 'Your video is processed in your browser and never uploaded.',
    opening: 'Opening the video…',
    replace: 'Choose another video',
    noPreview: 'This browser cannot play this video for preview, but the tool may still be able to process it.',
    resultTitle: 'Result',
    resultNoPreview: 'This browser cannot play this file for preview, but the downloaded file is fine and plays in other apps.',
    duration: 'Duration',
    size: 'Size',
    resolution: 'Resolution',
    weight: 'File size',
    start: 'Start',
    end: 'End',
    setStart: 'Set to current position',
    setEnd: 'Set to current position',
    timeHint: 'Minutes and seconds, for example 1:15.5',
    selected: (d: string) => `Selection: ${d}`,
    playSelection: 'Play selection',
    selError: {
      syntax: 'Enter the times as seconds or minutes:seconds, for example 75 or 1:15.',
      order: 'The end must come after the start.',
      beyond: 'A time is beyond the end of the video.',
      'too-short': 'The selection is too short.',
      'too-long': `A GIF can last ${MAX_GIF_SECONDS} seconds at most. Shorten the selection.`,
    } satisfies Record<SelectionError, string>,
    mute: 'Remove the sound',
    level: 'Compression',
    levels: { strong: 'Strong', balanced: 'Balanced', light: 'Light' } satisfies Record<CompressLevel, string>,
    levelHints: {
      strong: 'Smallest file. Fine for messaging apps; details get softer.',
      balanced: 'Good balance between size and quality. Recommended.',
      light: 'Best quality, smaller reduction.',
    } satisfies Record<CompressLevel, string>,
    resolutionLabel: 'Resolution',
    resolutions: { original: 'Keep original', 1080: '1080p (Full HD)', 720: '720p (HD)', 480: '480p' },
    estimate: (size: string, pct: number) => `Estimated size: about ${size} (${pct > 0 ? '−' : '+'}${Math.abs(pct)} %).`,
    gifWidth: 'Width',
    gifWidths: { 320: '320 px (small)', 480: '480 px', 640: '640 px (large)' },
    gifFps: 'Frames per second',
    gifFpsOptions: { 10: '10 (lighter)', 15: '15 (smoother)' },
    gifInfo: (w: number, h: number, frames: number) => `${w} × ${h} px · ${frames} frames · loops forever`,
    audioFormat: 'Audio format',
    audioFormats: { mp3: 'MP3', original: 'Original', wav: 'WAV' } satisfies Record<AudioFormat, string>,
    audioHints: {
      mp3: 'Plays everywhere: phones, cars, editing software. Re-encoded at the chosen quality.',
      original: (codec: string, ext: string) => `The ${codec.toUpperCase()} track is copied as it is into a .${ext} file: no quality loss, and very fast.`,
      wav: 'Uncompressed: perfect for editing or transcription software, but about 10 MB per minute.',
    },
    originalUnavailable: 'The sound of this video cannot be copied as it is into a common audio file. Choose MP3 or WAV.',
    bitrate: 'MP3 quality',
    bitrates: { 128: '128 kbit/s (speech, podcasts)', 192: '192 kbit/s (recommended)', 320: '320 kbit/s (best)' } satisfies Record<Mp3Bitrate, string>,
    audioEstimate: (size: string) => `Estimated size: about ${size}.`,
    muteInfo: 'The image is copied as it is: no quality loss, and it only takes a moment. All sound is removed.',
    run: { cut: 'Cut video', compress: 'Compress video', gif: 'Create GIF', mute: 'Remove audio', audio: 'Extract audio' } satisfies Record<VideoToolMode, string>,
    working: { cut: 'Cutting…', compress: 'Compressing…', gif: 'Creating the GIF…', mute: 'Removing the sound…', audio: 'Extracting the audio…' } satisfies Record<VideoToolMode, string>,
    keepOpen: 'Keep this tab open until it finishes.',
    cancel: 'Cancel',
    canceled: 'Canceled.',
    done: (name: string, size: string) => `Ready: ${name} (${size}). Check the preview, then click Download.`,
    saved: (before: string, after: string, pct: number) => `${before} → ${after} (−${pct} %).`,
    notSmaller: 'This video was already well compressed: the result is not smaller. Keep the original, or try a stronger compression or a lower resolution.',
    audioDropped: 'The sound could not be kept: this browser cannot encode the audio track. Try in Chrome or Edge.',
    download: 'Download',
    clear: 'Start over',
    errType: 'This is not a video file.',
    errSize: 'This video is larger than 1 GB. Cut it into shorter parts first.',
    errBrowser: 'Your browser cannot process video (WebCodecs is missing). Use a recent version of Chrome, Edge, Firefox or Safari.',
    errors: {
      unsupported: 'This video format could not be read. Use an MP4, MOV, WebM or MKV file.',
      'no-video': 'This file has no video track.',
      'no-audio': 'This video has no sound track: there is no audio to remove or extract.',
      undecodable: 'This browser cannot decode this video (its codec is not supported here). Try in Chrome or Edge, or convert it to MP4 (H.264) first.',
      'no-encoder': 'This browser cannot encode video in a compatible format. Try in a recent version of Chrome or Edge.',
      'too-large': 'Not enough memory to finish. Try a shorter selection, a lower resolution, or a computer instead of a phone.',
      unknown: 'Something went wrong while processing the video.',
    } satisfies Record<VideoErrorCode, string>,
    suffix: { cut: 'cut', compress: 'compressed', gif: '', mute: 'muted', audio: '' } satisfies Record<VideoToolMode, string>,
  },
  fr: {
    drop: 'Déposez une vidéo ici',
    or: 'ou',
    choose: 'Choisir une vidéo',
    accepted: 'MP4, MOV, WebM ou MKV · 1 Go maximum',
    local: "Votre vidéo est traitée dans votre navigateur et n'est jamais envoyée.",
    opening: 'Ouverture de la vidéo…',
    replace: 'Choisir une autre vidéo',
    noPreview: "Ce navigateur ne peut pas lire cette vidéo pour l'aperçu, mais l'outil pourra peut-être quand même la traiter.",
    resultTitle: 'Résultat',
    resultNoPreview: "Ce navigateur ne peut pas lire ce fichier pour l'aperçu, mais le fichier téléchargé est correct et se lit dans d'autres applications.",
    duration: 'Durée',
    size: 'Taille',
    resolution: 'Résolution',
    weight: 'Poids',
    start: 'Début',
    end: 'Fin',
    setStart: 'Position actuelle',
    setEnd: 'Position actuelle',
    timeHint: 'Minutes et secondes, par exemple 1:15.5',
    selected: (d: string) => `Sélection : ${d}`,
    playSelection: 'Lire la sélection',
    selError: {
      syntax: 'Saisissez les temps en secondes ou en minutes:secondes, par exemple 75 ou 1:15.',
      order: 'La fin doit venir après le début.',
      beyond: 'Un temps dépasse la fin de la vidéo.',
      'too-short': 'La sélection est trop courte.',
      'too-long': `Un GIF dure au maximum ${MAX_GIF_SECONDS} secondes. Raccourcissez la sélection.`,
    } satisfies Record<SelectionError, string>,
    mute: 'Supprimer le son',
    level: 'Compression',
    levels: { strong: 'Forte', balanced: 'Équilibrée', light: 'Légère' } satisfies Record<CompressLevel, string>,
    levelHints: {
      strong: 'Fichier le plus léger. Suffisant pour les messageries ; les détails sont adoucis.',
      balanced: 'Bon équilibre entre poids et qualité. Recommandé.',
      light: 'Meilleure qualité, réduction plus faible.',
    } satisfies Record<CompressLevel, string>,
    resolutionLabel: 'Résolution',
    resolutions: { original: "Garder l'original", 1080: '1080p (Full HD)', 720: '720p (HD)', 480: '480p' },
    estimate: (size: string, pct: number) => `Poids estimé : environ ${size} (${pct > 0 ? '−' : '+'}${Math.abs(pct)} %).`,
    gifWidth: 'Largeur',
    gifWidths: { 320: '320 px (petit)', 480: '480 px', 640: '640 px (grand)' },
    gifFps: 'Images par seconde',
    gifFpsOptions: { 10: '10 (plus léger)', 15: '15 (plus fluide)' },
    gifInfo: (w: number, h: number, frames: number) => `${w} × ${h} px · ${frames} images · lecture en boucle`,
    audioFormat: 'Format audio',
    audioFormats: { mp3: 'MP3', original: 'Original', wav: 'WAV' } satisfies Record<AudioFormat, string>,
    audioHints: {
      mp3: 'Se lit partout : téléphones, voitures, logiciels de montage. Réencodé dans la qualité choisie.',
      original: (codec: string, ext: string) => `La piste ${codec.toUpperCase()} est copiée telle quelle dans un fichier .${ext} : aucune perte de qualité, et c'est très rapide.`,
      wav: 'Non compressé : idéal pour les logiciels de montage ou de transcription, mais environ 10 Mo par minute.',
    },
    originalUnavailable: "Le son de cette vidéo ne peut pas être copié tel quel dans un fichier audio courant. Choisissez MP3 ou WAV.",
    bitrate: 'Qualité MP3',
    bitrates: { 128: '128 kbit/s (voix, podcasts)', 192: '192 kbit/s (recommandé)', 320: '320 kbit/s (meilleure)' } satisfies Record<Mp3Bitrate, string>,
    audioEstimate: (size: string) => `Poids estimé : environ ${size}.`,
    muteInfo: "L'image est copiée telle quelle : aucune perte de qualité, et c'est l'affaire d'un instant. Tout le son est supprimé.",
    run: { cut: 'Couper la vidéo', compress: 'Compresser la vidéo', gif: 'Créer le GIF', mute: 'Supprimer le son', audio: "Extraire l'audio" } satisfies Record<VideoToolMode, string>,
    working: { cut: 'Découpage…', compress: 'Compression…', gif: 'Création du GIF…', mute: 'Suppression du son…', audio: "Extraction de l'audio…" } satisfies Record<VideoToolMode, string>,
    keepOpen: "Gardez cet onglet ouvert jusqu'à la fin.",
    cancel: 'Annuler',
    canceled: 'Annulé.',
    done: (name: string, size: string) => `Prêt : ${name} (${size}). Vérifiez l'aperçu, puis cliquez sur Télécharger.`,
    saved: (before: string, after: string, pct: number) => `${before} → ${after} (−${pct} %).`,
    notSmaller: "Cette vidéo était déjà bien compressée : le résultat n'est pas plus léger. Gardez l'original, ou essayez une compression plus forte ou une résolution plus basse.",
    audioDropped: "Le son n'a pas pu être conservé : ce navigateur ne sait pas encoder la piste audio. Essayez avec Chrome ou Edge.",
    download: 'Télécharger',
    clear: 'Recommencer',
    errType: "Ce fichier n'est pas une vidéo.",
    errSize: "Cette vidéo dépasse 1 Go. Découpez-la d'abord en parties plus courtes.",
    errBrowser: 'Votre navigateur ne sait pas traiter la vidéo (WebCodecs manquant). Utilisez une version récente de Chrome, Edge, Firefox ou Safari.',
    errors: {
      unsupported: "Ce format vidéo n'a pas pu être lu. Utilisez un fichier MP4, MOV, WebM ou MKV.",
      'no-video': "Ce fichier ne contient pas de piste vidéo.",
      'no-audio': "Cette vidéo n'a pas de piste son : il n'y a pas d'audio à supprimer ni à extraire.",
      undecodable: "Ce navigateur ne sait pas décoder cette vidéo (son codec n'est pas pris en charge ici). Essayez avec Chrome ou Edge, ou convertissez-la d'abord en MP4 (H.264).",
      'no-encoder': 'Ce navigateur ne sait pas encoder de vidéo dans un format compatible. Essayez avec une version récente de Chrome ou Edge.',
      'too-large': "Mémoire insuffisante pour terminer. Essayez une sélection plus courte, une résolution plus basse, ou un ordinateur plutôt qu'un téléphone.",
      unknown: 'Un problème est survenu pendant le traitement de la vidéo.',
    } satisfies Record<VideoErrorCode, string>,
    suffix: { cut: 'extrait', compress: 'compresse', gif: '', mute: 'sans-son', audio: '' } satisfies Record<VideoToolMode, string>,
  },
};

interface Loaded {
  file: File;
  url: string;
  info: VideoInfo;
}

interface Result {
  blob: Blob;
  name: string;
  /** Object URL of the result, shown as a preview under the tool. */
  preview: string;
  audioDropped: boolean;
}

@Component({
  selector: 'tv-video-tools',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="tool video-tool">
      @if (!video()) {
        <label class="dropzone" [class.is-over]="dragOver()" (dragover)="onDragOver($event)"
               (dragleave)="dragOver.set(false)" (drop)="onDrop($event)">
          <tv-icon [name]="icon()" [size]="48" />
          <span class="dropzone__title">{{ t().drop }}</span>
          <span class="hint">{{ t().or }}</span>
          <span class="btn">{{ t().choose }}</span>
          <input type="file" class="visually-hidden" accept="video/*,.mp4,.m4v,.mov,.webm,.mkv"
                 [disabled]="opening()" (change)="onPick($any($event.target))" />
          <span class="hint">{{ t().accepted }}</span>
          <span class="hint">{{ t().local }}</span>
          @if (opening()) {
            <span class="hint" aria-live="polite">{{ t().opening }}</span>
          }
        </label>
      } @else {
        @let v = video()!;
        <div class="video-tool__stage" (dragover)="onDragOver($event)" (dragleave)="dragOver.set(false)"
             (drop)="onDrop($event)" [class.is-over]="dragOver()">
          <!-- Preview only: the browser may not play every format the tool can read. -->
          <video #player class="video-tool__player" [src]="v.url" controls playsinline preload="metadata"
                 (timeupdate)="onTimeUpdate()" (error)="noPreview.set(true)"></video>
          @if (noPreview()) {
            <p class="hint">{{ t().noPreview }}</p>
          }
        </div>

        <dl class="stats stats--inline video-tool__facts">
          <div class="stat"><dt>{{ t().duration }}</dt><dd>{{ time(v.info.duration) }}</dd></div>
          <div class="stat"><dt>{{ t().resolution }}</dt><dd>{{ v.info.width }} × {{ v.info.height }}</dd></div>
          <div class="stat"><dt>{{ t().weight }}</dt><dd>{{ bytes(v.file.size) }}</dd></div>
        </dl>
        <p class="hint video-tool__name">{{ v.file.name }}</p>

        <label class="btn btn--outline btn--sm file-button">
          <tv-icon name="upload" [size]="16" /> {{ t().replace }}
          <input type="file" class="visually-hidden" accept="video/*,.mp4,.m4v,.mov,.webm,.mkv"
                 [disabled]="working()" (change)="onPick($any($event.target))" />
        </label>

        @if (hasSelection()) {
          <fieldset class="video-tool__range">
            <div class="tool__grid">
              <div class="field">
                <label class="field__label" for="video-start">{{ t().start }}</label>
                <input id="video-start" class="input" inputmode="decimal" autocomplete="off" [value]="startText()"
                       aria-describedby="video-sel-hint" [attr.aria-invalid]="selError() ? true : null"
                       (input)="setStart($any($event.target).value)" />
                <button type="button" class="btn btn--ghost btn--sm" (click)="useCurrent('start')">
                  <tv-icon name="clock" [size]="16" /> {{ t().setStart }}
                </button>
              </div>
              <div class="field">
                <label class="field__label" for="video-end">{{ t().end }}</label>
                <input id="video-end" class="input" inputmode="decimal" autocomplete="off" [value]="endText()"
                       aria-describedby="video-sel-hint" [attr.aria-invalid]="selError() ? true : null"
                       (input)="setEnd($any($event.target).value)" />
                <button type="button" class="btn btn--ghost btn--sm" (click)="useCurrent('end')">
                  <tv-icon name="clock" [size]="16" /> {{ t().setEnd }}
                </button>
              </div>
            </div>
            <div class="video-timeline" aria-hidden="true">
              @if (bar(); as b) {
                <span class="video-timeline__sel" [style.left.%]="b.left" [style.width.%]="b.width"></span>
              }
            </div>
            <p class="hint" id="video-sel-hint" [class.field__error]="selError()">
              @if (selError()) {
                {{ selError() }}
              } @else if (selection(); as s) {
                {{ t().selected(time(s.end - s.start)) }} · {{ t().timeHint }}
              }
            </p>
            <button type="button" class="btn btn--outline btn--sm" [disabled]="!selection() || noPreview()" (click)="playSelection()">
              <tv-icon name="play" [size]="16" /> {{ t().playSelection }}
            </button>
          </fieldset>
        }

        @switch (mode()) {
          @case ('cut') {
            @if (v.info.hasAudio) {
              <label class="check"><input type="checkbox" [checked]="mute()" (change)="setMute($any($event.target).checked)" /> {{ t().mute }}</label>
            }
          }
          @case ('compress') {
            <fieldset class="pdf-tool__options">
              <legend class="field__label">{{ t().level }}</legend>
              <div class="segmented" role="radiogroup" [attr.aria-label]="t().level">
                @for (l of levels; track l) {
                  <button type="button" role="radio" [attr.aria-checked]="level() === l" [class.is-active]="level() === l"
                          (click)="setLevel(l)">{{ t().levels[l] }}</button>
                }
              </div>
              <p class="hint">{{ t().levelHints[level()] }}</p>
            </fieldset>
            <div class="tool__grid">
              <div class="field">
                <label class="field__label" for="video-res">{{ t().resolutionLabel }}</label>
                <select id="video-res" class="input" (change)="setResolution($any($event.target).value)">
                  @for (r of resolutions(); track r) {
                    <option [value]="r" [selected]="r === resolution()">{{ t().resolutions[r] }}</option>
                  }
                </select>
              </div>
            </div>
            @if (v.info.hasAudio) {
              <label class="check"><input type="checkbox" [checked]="mute()" (change)="setMute($any($event.target).checked)" /> {{ t().mute }}</label>
            }
            @if (estimate(); as e) {
              <p class="hint">{{ t().estimate(bytes(e.bytes), e.pct) }}</p>
            }
          }
          @case ('mute') {
            <p class="hint">{{ t().muteInfo }}</p>
          }
          @case ('audio') {
            <fieldset class="pdf-tool__options">
              <legend class="field__label">{{ t().audioFormat }}</legend>
              <div class="segmented" role="radiogroup" [attr.aria-label]="t().audioFormat">
                @for (f of audioFormats; track f) {
                  <button type="button" role="radio" [attr.aria-checked]="audioFormat() === f" [class.is-active]="audioFormat() === f"
                          (click)="setAudioFormat(f)">{{ t().audioFormats[f] }}</button>
                }
              </div>
              <p class="hint">
                @switch (audioFormat()) {
                  @case ('mp3') { {{ t().audioHints.mp3 }} }
                  @case ('wav') { {{ t().audioHints.wav }} }
                  @case ('original') {
                    @if (originalExt(); as ext) { {{ t().audioHints.original(v.info.audioCodec ?? '', ext) }} } @else { {{ t().originalUnavailable }} }
                  }
                }
              </p>
            </fieldset>
            @if (audioFormat() === 'mp3') {
              <div class="tool__grid">
                <div class="field">
                  <label class="field__label" for="mp3-bitrate">{{ t().bitrate }}</label>
                  <select id="mp3-bitrate" class="input" (change)="setBitrate(+$any($event.target).value)">
                    @for (b of mp3Bitrates; track b) {
                      <option [value]="b" [selected]="b === bitrate()">{{ t().bitrates[b] }}</option>
                    }
                  </select>
                </div>
              </div>
              @if (selection(); as s) {
                <p class="hint">{{ t().audioEstimate(bytes(mp3Estimate(s.end - s.start))) }}</p>
              }
            }
          }
          @case ('gif') {
            <div class="tool__grid">
              <div class="field">
                <label class="field__label" for="gif-width">{{ t().gifWidth }}</label>
                <select id="gif-width" class="input" (change)="setGifWidth(+$any($event.target).value)">
                  @for (w of gifWidths; track w) {
                    <option [value]="w" [selected]="w === gifWidth()">{{ t().gifWidths[w] }}</option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field__label" for="gif-fps">{{ t().gifFps }}</label>
                <select id="gif-fps" class="input" (change)="setGifFps(+$any($event.target).value)">
                  @for (f of gifFpsOptions; track f) {
                    <option [value]="f" [selected]="f === gifFps()">{{ t().gifFpsOptions[f] }}</option>
                  }
                </select>
              </div>
            </div>
            @if (gifPlan(); as g) {
              <p class="hint">{{ t().gifInfo(g.width, g.height, g.frames) }}</p>
            }
          }
        }
      }

      <div aria-live="polite">
        @if (working()) {
          <div class="video-progress">
            <p class="hint">{{ t().working[mode()] }} {{ percent() }} % · {{ t().keepOpen }}</p>
            <div class="video-progress__bar" role="progressbar" aria-valuemin="0" aria-valuemax="100"
                 [attr.aria-valuenow]="percent()" [attr.aria-label]="t().working[mode()]">
              <span [style.width.%]="percent()"></span>
            </div>
          </div>
        }
        @if (notice()) {
          <p class="alert alert--warn">{{ notice() }}</p>
        }
        @if (result(); as r) {
          <p class="alert alert--ok">
            {{ t().done(r.name, bytes(r.blob.size)) }}
            @if (saving(); as s) { {{ t().saved(bytes(s.before), bytes(s.after), s.pct) }} }
          </p>
          @if (r.audioDropped) {
            <p class="alert alert--warn">{{ t().audioDropped }}</p>
          }
          @if (notSmaller()) {
            <p class="alert alert--warn">{{ t().notSmaller }}</p>
          }
          <div class="video-tool__result">
            <p class="tool__subtitle">{{ t().resultTitle }}</p>
            @switch (mode()) {
              @case ('gif') {
                <img class="video-tool__gif" [src]="r.preview" [alt]="t().resultTitle + ' : ' + r.name" />
              }
              @case ('audio') {
                <audio class="video-tool__audio" [src]="r.preview" controls preload="metadata" (error)="resultNoPreview.set(true)"></audio>
              }
              @default {
                <video class="video-tool__player" [src]="r.preview" controls playsinline preload="metadata"
                       (error)="resultNoPreview.set(true)"></video>
              }
            }
            @if (resultNoPreview()) {
              <p class="hint">{{ t().resultNoPreview }}</p>
            }
          </div>
        }
      </div>
      @if (error()) {
        <p class="alert alert--error" role="alert">{{ error() }}</p>
      }

      @if (video()) {
        <div class="tool__actions">
          @if (working()) {
            <button type="button" class="btn btn--outline" (click)="cancel()">{{ t().cancel }}</button>
          } @else {
            @if (result(); as r) {
              <button type="button" class="btn" (click)="download()">
                <tv-icon name="download" [size]="16" /> {{ t().download }} ({{ bytes(r.blob.size) }})
              </button>
            }
            <button type="button" class="btn" [class.btn--outline]="result()" [disabled]="!canRun()" (click)="run()">
              {{ t().run[mode()] }}
            </button>
            <button type="button" class="btn btn--ghost" (click)="reset()">{{ t().clear }}</button>
          }
        </div>
      }
    </div>
  `,
})
export class VideoToolsComponent implements OnDestroy {
  readonly lang = input.required<Lang>();
  readonly mode = input.required<VideoToolMode>();
  private readonly analytics = inject(AnalyticsService);
  private readonly adsense = inject(AdsenseService);
  private readonly player = viewChild<ElementRef<HTMLVideoElement>>('player');
  protected readonly t = computed(() => I18N[this.lang()]);

  protected readonly levels: CompressLevel[] = ['strong', 'balanced', 'light'];
  protected readonly gifWidths: GifWidth[] = [320, 480, 640];
  protected readonly gifFpsOptions: GifFps[] = [10, 15];
  protected readonly audioFormats: AudioFormat[] = ['mp3', 'original', 'wav'];
  protected readonly mp3Bitrates: Mp3Bitrate[] = [128, 192, 320];

  protected readonly video = signal<Loaded | null>(null);
  protected readonly opening = signal(false);
  protected readonly noPreview = signal(false);
  protected readonly startText = signal('');
  protected readonly endText = signal('');
  protected readonly mute = signal(false);
  protected readonly level = signal<CompressLevel>('balanced');
  protected readonly resolution = signal<Resolution>('original');
  protected readonly gifWidth = signal<GifWidth>(480);
  protected readonly gifFps = signal<GifFps>(10);
  protected readonly audioFormat = signal<AudioFormat>('mp3');
  protected readonly bitrate = signal<Mp3Bitrate>(192);
  protected readonly working = signal(false);
  protected readonly progress = signal(0);
  protected readonly error = signal('');
  protected readonly notice = signal('');
  protected readonly result = signal<Result | null>(null);
  protected readonly dragOver = signal(false);
  /** The browser cannot play the result (e.g. MKV), the file itself is fine. */
  protected readonly resultNoPreview = signal(false);

  private static readonly ICONS: Record<VideoToolMode, string> = {
    cut: 'video-cut',
    compress: 'video-compress',
    gif: 'video-gif',
    mute: 'video-mute',
    audio: 'audio-extract',
  };
  protected readonly icon = computed(() => VideoToolsComponent.ICONS[this.mode()]);
  /** Modes that work on a start / end passage. */
  protected readonly hasSelection = computed(() => this.mode() === 'cut' || this.mode() === 'gif' || this.mode() === 'audio');
  /** Extension of the audio track copied as is, null when it cannot be copied. */
  protected readonly originalExt = computed(() => originalAudioExtension(this.video()?.info.audioCodec ?? null));
  protected readonly percent = computed(() => Math.min(100, Math.floor(this.progress() * 100)));

  /** Resolutions offered: only those smaller than the video. */
  protected readonly resolutions = computed<Resolution[]>(() => {
    const v = this.video();
    const short = v ? Math.min(v.info.width, v.info.height) : Infinity;
    return ['original', ...([1080, 720, 480] as const).filter((r) => r < short)];
  });

  private readonly checked = computed(() => {
    const v = this.video();
    if (!v || !this.hasSelection()) return null;
    return checkSelection(this.startText(), this.endText(), v.info.duration, this.mode() === 'gif' ? MAX_GIF_SECONDS : Infinity);
  });
  protected readonly selection = computed(() => {
    const c = this.checked();
    return c?.ok ? c : null;
  });
  protected readonly selError = computed(() => {
    const c = this.checked();
    return c && !c.ok ? this.t().selError[c.error] : '';
  });
  /** Highlighted part of the timeline, in percent. */
  protected readonly bar = computed(() => {
    const s = this.selection();
    const v = this.video();
    if (!s || !v) return null;
    return { left: (s.start / v.info.duration) * 100, width: ((s.end - s.start) / v.info.duration) * 100 };
  });

  private readonly compressPlan = computed(() => {
    const v = this.video();
    if (!v || this.mode() !== 'compress') return null;
    const size = targetSize(v.info.width, v.info.height, this.resolution());
    const scale = (size.width * size.height) / (v.info.width * v.info.height);
    const source = v.info.videoBitrate ? v.info.videoBitrate * Math.min(1, scale) : null;
    const video = compressedVideoBitrate(this.level(), size.width, size.height, v.info.fps, source);
    const audio = this.mute() || !v.info.hasAudio ? 0 : compressedAudioBitrate(this.level());
    return { size, bytes: estimateCompressedBytes(video, audio, v.info.duration) };
  });
  protected readonly estimate = computed(() => {
    const plan = this.compressPlan();
    const v = this.video();
    if (!plan || !v) return null;
    return { bytes: plan.bytes, pct: Math.round((1 - plan.bytes / v.file.size) * 100) };
  });

  protected readonly gifPlan = computed(() => {
    const v = this.video();
    const s = this.selection();
    if (!v || !s || this.mode() !== 'gif') return null;
    const size = gifSize(v.info.width, v.info.height, this.gifWidth());
    return { ...size, frames: frameTimestamps(s.start, s.end, this.gifFps()).length };
  });

  protected readonly saving = computed(() => {
    const r = this.result();
    const v = this.video();
    if (!r || !v || this.mode() !== 'compress' || r.blob.size >= v.file.size) return null;
    return { before: v.file.size, after: r.blob.size, pct: Math.round((1 - r.blob.size / v.file.size) * 100) };
  });
  protected readonly notSmaller = computed(() => {
    const r = this.result();
    const v = this.video();
    return !!r && !!v && this.mode() === 'compress' && r.blob.size >= v.file.size;
  });

  protected readonly canRun = computed(() => {
    const v = this.video();
    if (this.working() || !v) return false;
    switch (this.mode()) {
      case 'compress':
        return true;
      case 'mute':
        return v.info.hasAudio;
      case 'audio':
        return v.info.hasAudio && !!this.selection() && (this.audioFormat() !== 'original' || !!this.originalExt());
      default:
        return !!this.selection();
    }
  });

  private abort: AbortController | null = null;
  /** End of "Play selection", in seconds. */
  private stopAt: number | null = null;

  // --- Opening a video -------------------------------------------------------------

  protected onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(true);
  }

  protected onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(false);
    const file = event.dataTransfer?.files?.[0];
    if (file && !this.working()) void this.open(file);
  }

  protected onPick(target: HTMLInputElement): void {
    const file = target.files?.[0];
    target.value = '';
    if (file) void this.open(file);
  }

  private async open(file: File): Promise<void> {
    const t = this.t();
    const tool = TOOL_ID[this.mode()];
    this.error.set('');
    this.notice.set('');
    this.clearResult();
    if (!isVideoFile(file)) return this.fail(t.errType, tool);
    if (file.size > MAX_VIDEO_BYTES) return this.fail(t.errSize, tool);
    if (typeof VideoDecoder === 'undefined' || typeof VideoEncoder === 'undefined') {
      // Cutting can sometimes work without WebCodecs, but not reliably: be clear up front.
      return this.fail(t.errBrowser, tool);
    }
    this.opening.set(true);
    try {
      const info = await (await loadOps()).probeVideo(file);
      if (!info.hasAudio && (this.mode() === 'mute' || this.mode() === 'audio')) {
        this.fail(t.errors['no-audio'], tool);
        return;
      }
      this.release();
      this.noPreview.set(false);
      this.video.set({ file, url: URL.createObjectURL(file), info });
      this.mute.set(false);
      this.resolution.set('original');
      this.startText.set(formatTime(0));
      this.endText.set(formatTime(this.mode() === 'gif' ? Math.min(info.duration, 5) : info.duration));
    } catch (e) {
      this.fail(this.errorText(e), tool);
    } finally {
      this.opening.set(false);
    }
  }

  private fail(message: string, tool: ToolId): void {
    this.error.set(message);
    this.analytics.track('tool_error', tool, this.lang());
  }

  // --- Selection ------------------------------------------------------------------------

  protected setStart(value: string): void {
    this.startText.set(value);
    this.clearResult();
  }

  protected setEnd(value: string): void {
    this.endText.set(value);
    this.clearResult();
  }

  protected useCurrent(which: 'start' | 'end'): void {
    const el = this.player()?.nativeElement;
    if (!el) return;
    // At the very end, use the real duration: currentTime can stop a frame short.
    const at = el.ended ? (this.video()?.info.duration ?? el.currentTime) : el.currentTime;
    if (which === 'start') this.setStart(formatTime(at));
    else this.setEnd(formatTime(at));
  }

  protected playSelection(): void {
    const el = this.player()?.nativeElement;
    const s = this.selection();
    if (!el || !s) return;
    this.stopAt = s.end;
    el.currentTime = s.start;
    void el.play().catch(() => undefined);
  }

  protected onTimeUpdate(): void {
    const el = this.player()?.nativeElement;
    if (el && this.stopAt !== null && el.currentTime >= this.stopAt) {
      el.pause();
      this.stopAt = null;
    }
  }

  // --- Options --------------------------------------------------------------------------

  protected setMute(value: boolean): void {
    this.mute.set(value);
    this.clearResult();
  }

  protected setLevel(value: CompressLevel): void {
    this.level.set(value);
    this.clearResult();
  }

  protected setResolution(value: string): void {
    const n = Number(value);
    this.resolution.set(n === 1080 || n === 720 || n === 480 ? n : 'original');
    this.clearResult();
  }

  protected setGifWidth(value: number): void {
    this.gifWidth.set(value === 320 || value === 640 ? value : 480);
    this.clearResult();
  }

  protected setAudioFormat(value: AudioFormat): void {
    this.audioFormat.set(value);
    this.clearResult();
  }

  protected setBitrate(value: number): void {
    this.bitrate.set(value === 128 || value === 320 ? value : 192);
    this.clearResult();
  }

  protected mp3Estimate(duration: number): number {
    return mp3Bytes(this.bitrate(), duration);
  }

  protected setGifFps(value: number): void {
    this.gifFps.set(value === 15 ? 15 : 10);
    this.clearResult();
  }

  // --- Running ----------------------------------------------------------------------------

  protected async run(): Promise<void> {
    const v = this.video();
    if (!v || !this.canRun()) return;
    const mode = this.mode();
    const tool = TOOL_ID[mode];
    const t = this.t();
    this.player()?.nativeElement.pause();
    this.working.set(true);
    this.progress.set(0);
    this.error.set('');
    this.notice.set('');
    this.clearResult();
    this.adsense.suppress('video-processing');
    const abort = new AbortController();
    this.abort = abort;
    const onProgress = (p: number) => this.progress.set(p);
    try {
      const ops = await loadOps();
      const s = this.selection();
      const out =
        mode === 'mute'
          ? await ops.muteVideo(v.file, onProgress, abort.signal)
          : mode === 'audio' && s
            ? await ops.extractAudio(v.file, v.info, { start: s.start, end: s.end, format: this.audioFormat(), bitrate: this.bitrate() }, onProgress, abort.signal)
            : mode === 'cut' && s
          ? await ops.cutVideo(v.file, { start: s.start, end: s.end, mute: this.mute() }, onProgress, abort.signal)
          : mode === 'gif' && s
            ? await ops.videoToGif(v.file, v.info, { start: s.start, end: s.end, width: this.gifWidth(), fps: this.gifFps() }, onProgress, abort.signal)
            : await ops.compressVideo(v.file, v.info, { level: this.level(), resolution: this.resolution(), mute: this.mute() }, onProgress, abort.signal);
      const base = baseName(v.file.name);
      const name = mode === 'gif' || mode === 'audio' ? `${base}.${out.extension}` : outputName(base, t.suffix[mode], out.extension);
      this.result.set({
        blob: out.blob,
        name,
        audioDropped: out.audioDropped,
        preview: URL.createObjectURL(out.blob),
      });
      this.analytics.track('tool_used', tool, this.lang());
    } catch (e) {
      if (abort.signal.aborted) {
        this.notice.set(t.canceled);
      } else {
        this.error.set(this.errorText(e));
        this.analytics.track('tool_error', tool, this.lang());
      }
    } finally {
      this.abort = null;
      this.working.set(false);
      this.adsense.release('video-processing');
    }
  }

  protected cancel(): void {
    this.abort?.abort();
  }

  /** Saves the result: only on the user's click, after the preview. */
  protected download(): void {
    const r = this.result();
    if (!r) return;
    downloadBlob(r.blob, r.name);
    this.analytics.track('download', TOOL_ID[this.mode()], this.lang());
  }

  protected reset(): void {
    this.abort?.abort();
    this.release();
    this.video.set(null);
    this.error.set('');
    this.notice.set('');
    this.noPreview.set(false);
    this.clearResult();
  }

  protected time(seconds: number): string {
    return formatTime(seconds);
  }

  protected bytes(n: number): string {
    return formatBytes(n, this.lang());
  }

  private errorText(e: unknown): string {
    return this.t().errors[e instanceof VideoToolError ? e.code : 'unknown'];
  }

  private clearResult(): void {
    const r = this.result();
    if (r) URL.revokeObjectURL(r.preview);
    this.resultNoPreview.set(false);
    this.result.set(null);
  }

  private release(): void {
    const v = this.video();
    if (v) URL.revokeObjectURL(v.url);
  }

  ngOnDestroy(): void {
    this.abort?.abort();
    this.release();
    this.clearResult();
  }
}
