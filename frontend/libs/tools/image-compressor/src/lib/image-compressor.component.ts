import { ChangeDetectionStrategy, Component, OnDestroy, computed, inject, input, signal } from '@angular/core';
import { AdsenseService } from '@toolvance/adsense';
import { AnalyticsService } from '@toolvance/analytics';
import { Lang } from '@toolvance/content';
import { IconComponent, downloadBlob, formatBytes, formatNumber } from '@toolvance/shared-ui';
import { OutputFormat, compressImage, outputName, savings, validateFile } from './compress';

const I18N = {
  en: {
    drop: 'Drop an image here',
    or: 'or',
    choose: 'Choose a file',
    accepted: 'JPG, PNG or WebP · up to 20 MB · one image at a time',
    format: 'Output format',
    quality: 'Quality',
    pngQuality: 'PNG is lossless: the quality setting has no effect. Choose WebP or JPEG to reduce the size further.',
    maxWidth: 'Maximum width (px)',
    maxWidthHint: 'Leave empty to keep the original dimensions. Images are never enlarged.',
    original: 'Original',
    compressed: 'Compressed',
    saved: 'Saved',
    larger: 'The result is larger than the original. Keep the original, or try WebP / a lower quality.',
    download: 'Download',
    another: 'Another image',
    working: 'Compressing…',
    errType: 'This format is not supported. Use a JPG, PNG or WebP image.',
    errSize: 'This file is larger than 20 MB.',
    errDecode: 'This image could not be read. It may be damaged or use an unsupported variant.',
    errPixels: 'This image has too many pixels to be processed safely in the browser.',
    fallback: 'Your browser cannot encode this format; the result was saved as PNG.',
    compare: 'Drag to compare before and after',
    before: 'Before',
    after: 'After',
  },
  fr: {
    drop: 'Déposez une image ici',
    or: 'ou',
    choose: 'Choisir un fichier',
    accepted: 'JPG, PNG ou WebP · 20 Mo maximum · une image à la fois',
    format: 'Format de sortie',
    quality: 'Qualité',
    pngQuality: 'Le PNG est sans perte : le réglage de qualité est sans effet. Choisissez WebP ou JPEG pour réduire davantage le poids.',
    maxWidth: 'Largeur maximale (px)',
    maxWidthHint: 'Laissez vide pour conserver les dimensions. Les images ne sont jamais agrandies.',
    original: 'Original',
    compressed: 'Compressée',
    saved: 'Économie',
    larger: "Le résultat est plus lourd que l'original. Gardez l'original, ou essayez WebP / une qualité plus basse.",
    download: 'Télécharger',
    another: 'Autre image',
    working: 'Compression…',
    errType: "Ce format n'est pas pris en charge. Utilisez une image JPG, PNG ou WebP.",
    errSize: 'Ce fichier dépasse 20 Mo.',
    errDecode: "Cette image n'a pas pu être lue. Elle est peut-être endommagée ou d'une variante non prise en charge.",
    errPixels: "Cette image contient trop de pixels pour être traitée sans risque dans le navigateur.",
    fallback: 'Votre navigateur ne sait pas encoder ce format : le résultat a été enregistré en PNG.',
    compare: 'Faites glisser pour comparer avant et après',
    before: 'Avant',
    after: 'Après',
  },
};

interface Result {
  blob: Blob;
  url: string;
  width: number;
  height: number;
  fallback: boolean;
}

@Component({
  selector: 'tv-image-compressor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="tool">
      @if (!file()) {
        <label class="dropzone" [class.is-over]="dragOver()" (dragover)="onDragOver($event)"
               (dragleave)="dragOver.set(false)" (drop)="onDrop($event)">
          <tv-icon name="image" [size]="48" />
          <span class="dropzone__title">{{ t().drop }}</span>
          <span class="hint">{{ t().or }}</span>
          <span class="btn">{{ t().choose }}</span>
          <input type="file" class="visually-hidden" accept="image/jpeg,image/png,image/webp"
                 (change)="onPick($any($event.target))" />
          <span class="hint">{{ t().accepted }}</span>
        </label>
      } @else {
        <div class="tool__grid">
          <div class="field">
            <label class="field__label" for="ic-format">{{ t().format }}</label>
            <select id="ic-format" class="input" [value]="format()" (change)="setFormat($any($event.target).value)">
              <option value="image/webp">WebP</option>
              <option value="image/jpeg">JPEG</option>
              <option value="image/png">PNG</option>
            </select>
          </div>
          <div class="field">
            <label class="field__label" for="ic-quality">{{ t().quality }} : {{ quality() }}</label>
            <input id="ic-quality" type="range" class="range" min="10" max="100" [value]="quality()"
                   [disabled]="format() === 'image/png'" (change)="setQuality(+$any($event.target).value)" />
          </div>
          <div class="field">
            <label class="field__label" for="ic-width">{{ t().maxWidth }}</label>
            <input id="ic-width" type="number" class="input" min="16" max="10000" step="1" placeholder="—"
                   [value]="maxWidth() ?? ''" (change)="setMaxWidth($any($event.target).value)" />
          </div>
        </div>
        <p class="hint">{{ format() === 'image/png' ? t().pngQuality : t().maxWidthHint }}</p>

        @if (originalUrl() && result(); as r) {
          <!-- Sized to the image ratio (no letterboxing); the range input covers the whole
               stage so you can drag anywhere, and stays keyboard-accessible. -->
          <div class="compare" [style.--pos.%]="slider()" [style.aspect-ratio]="r.width + ' / ' + r.height"
               [style.max-width.px]="(560 * r.width) / r.height">
            <img class="compare__img" [src]="r.url" [alt]="t().after" />
            <img class="compare__img compare__img--before" [src]="originalUrl()" [alt]="t().before" />
            <span class="compare__tag compare__tag--before">{{ t().before }}</span>
            <span class="compare__tag compare__tag--after">{{ t().after }}</span>
            <input type="range" class="compare__range" min="0" max="100" [value]="slider()" [attr.aria-label]="t().compare"
                   (input)="slider.set(+$any($event.target).value)" />
            <span class="compare__handle" aria-hidden="true"></span>
          </div>
          <p class="hint compare__hint">{{ t().compare }}</p>
        }

        <div aria-live="polite">
          @if (working()) {
            <p class="hint">{{ t().working }}</p>
          }
          @if (result(); as r) {
            <dl class="stats stats--inline">
              <div class="stat"><dt>{{ t().original }}</dt><dd>{{ bytes(file()!.size) }}</dd></div>
              <div class="stat"><dt>{{ t().compressed }}</dt><dd>{{ bytes(r.blob.size) }} · {{ r.width }}×{{ r.height }}</dd></div>
              <div class="stat stat--lead"><dt>{{ t().saved }}</dt><dd>{{ percent() }} %</dd></div>
            </dl>
            @if (r.blob.size >= file()!.size) {
              <p class="alert alert--warn">{{ t().larger }}</p>
            }
            @if (r.fallback) {
              <p class="alert alert--warn">{{ t().fallback }}</p>
            }
          }
        </div>
      }
      @if (error()) {
        <p class="alert alert--error" role="alert">{{ error() }}</p>
      }
      @if (file()) {
        <div class="tool__actions">
          <button type="button" class="btn" [disabled]="!result()" (click)="download()">
            <tv-icon name="download" [size]="16" /> {{ t().download }}
          </button>
          <button type="button" class="btn btn--outline" (click)="reset()">{{ t().another }}</button>
        </div>
      }
    </div>
  `,
})
export class ImageCompressorComponent implements OnDestroy {
  readonly lang = input.required<Lang>();
  private readonly analytics = inject(AnalyticsService);
  private readonly adsense = inject(AdsenseService);
  protected readonly t = computed(() => I18N[this.lang()]);

  protected readonly file = signal<File | null>(null);
  protected readonly originalUrl = signal('');
  protected readonly result = signal<Result | null>(null);
  protected readonly format = signal<OutputFormat>('image/webp');
  protected readonly quality = signal(75);
  protected readonly maxWidth = signal<number | null>(null);
  protected readonly working = signal(false);
  protected readonly error = signal('');
  protected readonly dragOver = signal(false);
  protected readonly slider = signal(50);
  protected readonly percent = computed(() => {
    const r = this.result();
    const f = this.file();
    return r && f ? formatNumber(savings(f.size, r.blob.size), this.lang(), 1) : '0';
  });
  private job = 0;

  protected onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(true);
  }

  protected onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(false);
    const file = event.dataTransfer?.files?.[0];
    if (file) this.load(file);
  }

  protected onPick(target: HTMLInputElement): void {
    const file = target.files?.[0];
    target.value = '';
    if (file) this.load(file);
  }

  private load(file: File): void {
    const invalid = validateFile(file);
    if (invalid) {
      this.error.set(invalid === 'type' ? this.t().errType : this.t().errSize);
      return;
    }
    this.reset();
    this.file.set(file);
    this.originalUrl.set(URL.createObjectURL(file));
    if (file.type === 'image/png' && this.format() === 'image/png') this.format.set('image/webp');
    this.run();
  }

  protected setFormat(value: OutputFormat): void {
    this.format.set(value);
    this.run();
  }

  protected setQuality(value: number): void {
    this.quality.set(value);
    this.run();
  }

  protected setMaxWidth(value: string): void {
    const n = Math.floor(Number(value));
    this.maxWidth.set(value && n >= 16 ? n : null);
    this.run();
  }

  private async run(): Promise<void> {
    const file = this.file();
    if (!file) return;
    const job = ++this.job;
    this.working.set(true);
    this.error.set('');
    this.adsense.suppress('image-processing');
    try {
      const out = await compressImage(file, { format: this.format(), quality: this.quality() / 100, maxWidth: this.maxWidth() });
      if (job !== this.job) return;
      this.revokeResult();
      this.result.set({ blob: out.blob, url: URL.createObjectURL(out.blob), width: out.width, height: out.height, fallback: out.formatFallback });
      this.analytics.track('tool_used', 'image-compressor', this.lang());
    } catch (e) {
      if (job !== this.job) return;
      this.revokeResult();
      this.result.set(null);
      this.error.set((e as Error).message === 'too-many-pixels' ? this.t().errPixels : this.t().errDecode);
      this.analytics.track('tool_error', 'image-compressor', this.lang());
    } finally {
      if (job === this.job) {
        this.working.set(false);
        this.adsense.release('image-processing');
      }
    }
  }

  protected download(): void {
    const r = this.result();
    const f = this.file();
    if (!r || !f) return;
    downloadBlob(r.blob, outputName(f.name, (r.blob.type as OutputFormat) || this.format()));
    this.analytics.track('download', 'image-compressor', this.lang());
  }

  protected reset(): void {
    this.job++;
    this.revokeResult();
    if (this.originalUrl()) URL.revokeObjectURL(this.originalUrl());
    this.originalUrl.set('');
    this.result.set(null);
    this.file.set(null);
    this.error.set('');
    this.working.set(false);
    this.adsense.release('image-processing');
  }

  protected bytes(n: number): string {
    return formatBytes(n, this.lang());
  }

  private revokeResult(): void {
    const r = this.result();
    if (r) URL.revokeObjectURL(r.url);
  }

  ngOnDestroy(): void {
    this.reset();
  }
}
