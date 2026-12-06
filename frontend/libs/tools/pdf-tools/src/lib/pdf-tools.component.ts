import { ChangeDetectionStrategy, Component, OnDestroy, computed, inject, input, signal } from '@angular/core';
import { AdsenseService } from '@toolvance/adsense';
import { AnalyticsService } from '@toolvance/analytics';
import { Lang, ToolId } from '@toolvance/content';
import { IconComponent, downloadBlob, formatBytes } from '@toolvance/shared-ui';
import { zipSync } from 'fflate';
import type { PreviewSource, Thumbnail } from './pdf-preview';
import {
  Angle,
  ImageKind,
  MAX_IMAGES,
  MAX_IMAGE_BYTES,
  MAX_PDF_BYTES,
  MAX_PDF_FILES,
  MAX_TOTAL_BYTES,
  Margin,
  PageFormat,
  PdfImage,
  PdfToolError,
  SplitMode,
  baseName,
  imageKind,
  isPdfFile,
  jpegOrientation,
  parsePageRanges,
  pdfName,
  rangeIndices,
} from './pdf-utils';

/** pdf-lib (about 600 KB) is only downloaded once a PDF tool actually needs it. */
const loadOps = () => import('./pdf-ops');
/** pdf.js renders the result's pages; loaded once a result exists. */
const loadPreview = () => import('./pdf-preview');

/** Thumbnails shown at most, to stay fast on long documents. */
const MAX_THUMBS = 12;

export type PdfToolMode = 'merge' | 'split' | 'rotate' | 'images';

const TOOL_ID: Record<PdfToolMode, ToolId> = {
  merge: 'merge-pdf',
  split: 'split-pdf',
  rotate: 'rotate-pdf',
  images: 'image-to-pdf',
};

const I18N = {
  en: {
    drop: { merge: 'Drop your PDF files here', split: 'Drop a PDF here', rotate: 'Drop a PDF here', images: 'Drop your images here' },
    or: 'or',
    choose: { merge: 'Choose files', split: 'Choose a file', rotate: 'Choose a file', images: 'Choose images' },
    accepted: {
      merge: 'PDF · up to 100 MB per file · up to 30 files',
      split: 'PDF · up to 100 MB',
      rotate: 'PDF · up to 100 MB',
      images: 'JPG, PNG or WebP · up to 25 MB per image · up to 60 images',
    },
    local: 'Your files are processed in your browser and never uploaded.',
    addMore: 'Add files',
    addImages: 'Add images',
    replace: 'Choose another file',
    clear: 'Start over',
    order: 'Files are combined from top to bottom.',
    imageOrder: 'One image per page, from top to bottom.',
    up: 'Move up',
    down: 'Move down',
    remove: 'Remove',
    pages: (n: number) => (n === 1 ? '1 page' : `${n} pages`),
    total: (files: number, pages: number) => `${files} files · ${pages} pages in total`,
    needTwo: 'Add at least two PDF files to merge them.',
    splitMode: 'How to split',
    splitModes: { extract: 'Extract pages into one PDF', ranges: 'One PDF per range', every: 'One PDF per page' },
    ranges: 'Pages',
    rangesHint: (n: number) => `For example 1-3, 5, 8- (this document has ${n} pages).`,
    everyHint: (n: number) => `${n} files will be created and downloaded together as a .zip archive.`,
    rangesZip: 'Each range becomes a separate PDF; they are downloaded together as a .zip archive.',
    angle: 'Rotation',
    angles: { 90: '90° clockwise', 180: '180°', 270: '90° counter-clockwise' },
    scope: 'Pages to rotate',
    scopes: { all: 'All pages', some: 'Only these pages' },
    format: 'Page size',
    formats: { a4: 'A4', letter: 'US Letter', fit: 'Same as the image' },
    margin: 'Margin',
    margins: { none: 'None', small: 'Small (10 mm)', large: 'Large (20 mm)' },
    run: { merge: 'Merge PDF', split: 'Split PDF', rotate: 'Rotate PDF', images: 'Create PDF' },
    working: 'Working…',
    done: (name: string, size: string) => `Ready: ${name} (${size}). Check the preview, then click Download.`,
    download: 'Download',
    preview: 'Preview',
    previewing: 'Preparing the preview…',
    pageOf: (page: number, label?: string) => label ?? `Page ${page}`,
    morePages: (n: number) => (n === 1 ? '1 more page not shown.' : `${n} more pages not shown.`),
    moreFiles: (n: number) => (n === 1 ? '1 more file in the archive, not shown.' : `${n} more files in the archive, not shown.`),
    previewFailed: 'The preview could not be displayed, but the downloaded file is fine.',
    errType: { pdf: 'This is not a PDF file.', image: 'Use JPG, PNG or WebP images.' },
    errSize: 'This file is too large.',
    errTotal: 'The files are too large together. Process them in several batches.',
    errCount: 'Too many files at once.',
    errEncrypted: 'This PDF is password-protected or encrypted. Remove the protection first, then try again.',
    errInvalid: 'This file could not be read. It may be damaged or not a real PDF.',
    errEmpty: 'This PDF has no pages.',
    errImage: 'One of the images could not be read.',
    errRange: { empty: 'Enter the pages to use.', syntax: 'Use numbers and ranges such as 1-3, 5, 8-.', 'out-of-range': 'A page number is outside the document.' },
    errUnknown: 'Something went wrong while creating the PDF.',
    skipped: (name: string, reason: string) => `${name}: ${reason}`,
  },
  fr: {
    drop: { merge: 'Déposez vos fichiers PDF ici', split: 'Déposez un PDF ici', rotate: 'Déposez un PDF ici', images: 'Déposez vos images ici' },
    or: 'ou',
    choose: { merge: 'Choisir des fichiers', split: 'Choisir un fichier', rotate: 'Choisir un fichier', images: 'Choisir des images' },
    accepted: {
      merge: 'PDF · 100 Mo maximum par fichier · 30 fichiers maximum',
      split: 'PDF · 100 Mo maximum',
      rotate: 'PDF · 100 Mo maximum',
      images: 'JPG, PNG ou WebP · 25 Mo maximum par image · 60 images maximum',
    },
    local: 'Vos fichiers sont traités dans votre navigateur et ne sont jamais envoyés.',
    addMore: 'Ajouter des fichiers',
    addImages: 'Ajouter des images',
    replace: 'Choisir un autre fichier',
    clear: 'Recommencer',
    order: 'Les fichiers sont assemblés de haut en bas.',
    imageOrder: 'Une image par page, de haut en bas.',
    up: 'Monter',
    down: 'Descendre',
    remove: 'Retirer',
    pages: (n: number) => (n === 1 ? '1 page' : `${n} pages`),
    total: (files: number, pages: number) => `${files} fichiers · ${pages} pages au total`,
    needTwo: 'Ajoutez au moins deux fichiers PDF pour les fusionner.',
    splitMode: 'Mode de découpage',
    splitModes: { extract: 'Extraire des pages dans un PDF', ranges: 'Un PDF par plage', every: 'Un PDF par page' },
    ranges: 'Pages',
    rangesHint: (n: number) => `Par exemple 1-3, 5, 8- (ce document compte ${n} pages).`,
    everyHint: (n: number) => `${n} fichiers seront créés et téléchargés ensemble dans une archive .zip.`,
    rangesZip: 'Chaque plage devient un PDF distinct ; ils sont téléchargés ensemble dans une archive .zip.',
    angle: 'Rotation',
    angles: { 90: '90° sens horaire', 180: '180°', 270: '90° sens antihoraire' },
    scope: 'Pages à faire pivoter',
    scopes: { all: 'Toutes les pages', some: 'Seulement ces pages' },
    format: 'Format de page',
    formats: { a4: 'A4', letter: 'US Letter', fit: "Taille de l'image" },
    margin: 'Marge',
    margins: { none: 'Aucune', small: 'Petite (10 mm)', large: 'Grande (20 mm)' },
    run: { merge: 'Fusionner les PDF', split: 'Diviser le PDF', rotate: 'Faire pivoter', images: 'Créer le PDF' },
    working: 'Traitement…',
    done: (name: string, size: string) => `Prêt : ${name} (${size}). Vérifiez l'aperçu, puis cliquez sur Télécharger.`,
    download: 'Télécharger',
    preview: 'Aperçu',
    previewing: "Préparation de l'aperçu…",
    pageOf: (page: number, label?: string) => label ?? `Page ${page}`,
    morePages: (n: number) => (n === 1 ? '1 autre page non affichée.' : `${n} autres pages non affichées.`),
    moreFiles: (n: number) => (n === 1 ? "1 autre fichier dans l'archive, non affiché." : `${n} autres fichiers dans l'archive, non affichés.`),
    previewFailed: "L'aperçu n'a pas pu être affiché, mais le fichier téléchargé est correct.",
    errType: { pdf: "Ce fichier n'est pas un PDF.", image: 'Utilisez des images JPG, PNG ou WebP.' },
    errSize: 'Ce fichier est trop volumineux.',
    errTotal: 'Les fichiers sont trop volumineux ensemble. Traitez-les en plusieurs fois.',
    errCount: 'Trop de fichiers à la fois.',
    errEncrypted: 'Ce PDF est protégé par un mot de passe ou chiffré. Retirez la protection, puis réessayez.',
    errInvalid: "Ce fichier n'a pas pu être lu. Il est peut-être endommagé ou n'est pas un vrai PDF.",
    errEmpty: "Ce PDF ne contient aucune page.",
    errImage: "Une des images n'a pas pu être lue.",
    errRange: { empty: 'Indiquez les pages à utiliser.', syntax: 'Utilisez des numéros et des plages comme 1-3, 5, 8-.', 'out-of-range': 'Un numéro de page dépasse le document.' },
    errUnknown: 'Un problème est survenu pendant la création du PDF.',
    skipped: (name: string, reason: string) => `${name} : ${reason}`,
  },
};

interface Item {
  id: number;
  file: File;
  /** PDFs only. */
  bytes?: Uint8Array;
  pages: number;
  /** Images only: preview URL and kind. */
  thumb?: string;
  kind?: ImageKind;
}

interface Result {
  blob: Blob;
  name: string;
  /** The PDF(s) inside the result, for the preview. */
  sources: PreviewSource[];
}

@Component({
  selector: 'tv-pdf-tools',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="tool pdf-tool">
      @if (!items().length) {
        <label class="dropzone" [class.is-over]="dragOver()" (dragover)="onDragOver($event)"
               (dragleave)="dragOver.set(false)" (drop)="onDrop($event)">
          <tv-icon [name]="isImages() ? 'file-image' : 'file-pdf'" [size]="48" />
          <span class="dropzone__title">{{ t().drop[mode()] }}</span>
          <span class="hint">{{ t().or }}</span>
          <span class="btn">{{ t().choose[mode()] }}</span>
          <input type="file" class="visually-hidden" [accept]="accept()" [multiple]="multi()"
                 (change)="onPick($any($event.target))" />
          <span class="hint">{{ t().accepted[mode()] }}</span>
          <span class="hint">{{ t().local }}</span>
        </label>
      } @else {
        <div (dragover)="onDragOver($event)" (dragleave)="dragOver.set(false)" (drop)="onDrop($event)"
             [class.pdf-tool__drop]="dragOver()">
          @if (multi()) {
            <p class="hint">{{ isImages() ? t().imageOrder : t().order }}</p>
          }
          <ol class="pdf-list">
            @for (item of items(); track item.id; let i = $index, first = $first, last = $last) {
              <li class="pdf-list__item">
                @if (item.thumb) {
                  <img class="pdf-list__thumb" [src]="item.thumb" alt="" />
                } @else {
                  <span class="pdf-list__thumb pdf-list__thumb--icon"><tv-icon name="file-pdf" [size]="28" /></span>
                }
                <span class="pdf-list__text">
                  <span class="pdf-list__name">{{ item.file.name }}</span>
                  <span class="hint">{{ item.bytes ? t().pages(item.pages) + ' · ' : '' }}{{ bytes(item.file.size) }}</span>
                </span>
                @if (multi()) {
                  <span class="pdf-list__actions">
                    <button type="button" class="btn btn--ghost btn--sm" [disabled]="first" [attr.aria-label]="t().up + ' : ' + item.file.name"
                            (click)="move(i, -1)"><tv-icon name="chevron-up" [size]="16" /></button>
                    <button type="button" class="btn btn--ghost btn--sm" [disabled]="last" [attr.aria-label]="t().down + ' : ' + item.file.name"
                            (click)="move(i, 1)"><tv-icon name="chevron-down" [size]="16" /></button>
                    <button type="button" class="btn btn--ghost btn--sm" [attr.aria-label]="t().remove + ' : ' + item.file.name"
                            (click)="remove(i)"><tv-icon name="close" [size]="16" /></button>
                  </span>
                }
              </li>
            }
          </ol>
          @if (mode() === 'merge') {
            <p class="hint">{{ t().total(items().length, totalPages()) }}</p>
          }
        </div>

        <label class="btn btn--outline btn--sm file-button">
          <tv-icon name="upload" [size]="16" />
          {{ multi() ? (isImages() ? t().addImages : t().addMore) : t().replace }}
          <input type="file" class="visually-hidden" [accept]="accept()" [multiple]="multi()"
                 (change)="onPick($any($event.target))" />
        </label>

        @switch (mode()) {
          @case ('split') {
            <fieldset class="pdf-tool__options">
              <legend class="field__label">{{ t().splitMode }}</legend>
              <div class="segmented" role="radiogroup" [attr.aria-label]="t().splitMode">
                @for (m of splitModes; track m) {
                  <button type="button" role="radio" [attr.aria-checked]="splitMode() === m" [class.is-active]="splitMode() === m"
                          (click)="setSplitMode(m)">{{ t().splitModes[m] }}</button>
                }
              </div>
            </fieldset>
            @if (splitMode() !== 'every') {
              <div class="field">
                <label class="field__label" for="pdf-ranges">{{ t().ranges }}</label>
                <input id="pdf-ranges" class="input" inputmode="numeric" autocomplete="off" placeholder="1-3, 5"
                       [value]="rangesText()" [attr.aria-invalid]="rangeError() ? true : null" aria-describedby="pdf-ranges-hint"
                       (input)="setRanges($any($event.target).value)" />
                <p class="hint" id="pdf-ranges-hint">
                  {{ rangeError() || t().rangesHint(items()[0].pages) }}
                  @if (splitMode() === 'ranges') { {{ t().rangesZip }} }
                </p>
              </div>
            } @else {
              <p class="hint">{{ t().everyHint(items()[0].pages) }}</p>
            }
          }
          @case ('rotate') {
            <div class="tool__grid pdf-tool__options">
              <div class="field">
                <label class="field__label" for="pdf-angle">{{ t().angle }}</label>
                <select id="pdf-angle" class="input" [value]="angle()" (change)="setAngle(+$any($event.target).value)">
                  @for (a of angles; track a) {
                    <option [value]="a" [selected]="a === angle()">{{ t().angles[a] }}</option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field__label" for="pdf-scope">{{ t().scope }}</label>
                <select id="pdf-scope" class="input" [value]="scope()" (change)="setScope($any($event.target).value)">
                  <option value="all">{{ t().scopes.all }}</option>
                  <option value="some">{{ t().scopes.some }}</option>
                </select>
              </div>
            </div>
            @if (scope() === 'some') {
              <div class="field">
                <label class="field__label" for="pdf-ranges">{{ t().ranges }}</label>
                <input id="pdf-ranges" class="input" inputmode="numeric" autocomplete="off" placeholder="1, 3-4"
                       [value]="rangesText()" [attr.aria-invalid]="rangeError() ? true : null" aria-describedby="pdf-ranges-hint"
                       (input)="setRanges($any($event.target).value)" />
                <p class="hint" id="pdf-ranges-hint">{{ rangeError() || t().rangesHint(items()[0].pages) }}</p>
              </div>
            }
          }
          @case ('images') {
            <div class="tool__grid pdf-tool__options">
              <div class="field">
                <label class="field__label" for="pdf-format">{{ t().format }}</label>
                <select id="pdf-format" class="input" [value]="format()" (change)="setFormat($any($event.target).value)">
                  @for (f of formats; track f) {
                    <option [value]="f" [selected]="f === format()">{{ t().formats[f] }}</option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field__label" for="pdf-margin">{{ t().margin }}</label>
                <select id="pdf-margin" class="input" [value]="margin()" (change)="setMargin($any($event.target).value)">
                  @for (m of margins; track m) {
                    <option [value]="m" [selected]="m === margin()">{{ t().margins[m] }}</option>
                  }
                </select>
              </div>
            </div>
          }
        }
      }

      <div aria-live="polite">
        @for (msg of notices(); track $index) {
          <p class="alert alert--warn">{{ msg }}</p>
        }
        @if (working()) {
          <p class="hint">{{ t().working }}</p>
        }
        @if (result(); as r) {
          <p class="alert alert--ok">{{ t().done(r.name, bytes(r.blob.size)) }}</p>
          <div class="pdf-preview">
            <p class="tool__subtitle">{{ t().preview }}</p>
            @if (previewing()) {
              <p class="hint">{{ t().previewing }}</p>
            } @else if (previewFailed()) {
              <p class="hint">{{ t().previewFailed }}</p>
            }
            @if (thumbs().length) {
              <ul class="pdf-preview__grid">
                @for (th of thumbs(); track th.url) {
                  <li class="pdf-preview__item">
                    <img [src]="th.url" [width]="th.width" [height]="th.height" [alt]="t().pageOf(th.page, th.label)" />
                    <span class="hint">{{ t().pageOf(th.page, th.label) }}</span>
                  </li>
                }
              </ul>
              @if (hiddenPages()) {
                <p class="hint">{{ r.sources.length > 1 ? t().moreFiles(hiddenPages()) : t().morePages(hiddenPages()) }}</p>
              }
            }
          </div>
        }
      </div>
      @if (error()) {
        <p class="alert alert--error" role="alert">{{ error() }}</p>
      }

      @if (items().length) {
        <div class="tool__actions">
          @if (result(); as r) {
            <button type="button" class="btn" (click)="download()">
              <tv-icon name="download" [size]="16" /> {{ t().download }} ({{ bytes(r.blob.size) }})
            </button>
          }
          <button type="button" class="btn" [class.btn--outline]="result()" [disabled]="!canRun()" (click)="run()">
            {{ t().run[mode()] }}
          </button>
          <button type="button" class="btn btn--ghost" (click)="reset()">{{ t().clear }}</button>
        </div>
        @if (mode() === 'merge' && items().length < 2) {
          <p class="hint">{{ t().needTwo }}</p>
        }
      }
    </div>
  `,
})
export class PdfToolsComponent implements OnDestroy {
  readonly lang = input.required<Lang>();
  readonly mode = input.required<PdfToolMode>();
  private readonly analytics = inject(AnalyticsService);
  private readonly adsense = inject(AdsenseService);
  protected readonly t = computed(() => I18N[this.lang()]);

  protected readonly splitModes: SplitMode[] = ['extract', 'ranges', 'every'];
  protected readonly angles: Angle[] = [90, 180, 270];
  protected readonly formats: PageFormat[] = ['a4', 'letter', 'fit'];
  protected readonly margins: Margin[] = ['none', 'small', 'large'];

  protected readonly items = signal<Item[]>([]);
  protected readonly splitMode = signal<SplitMode>('extract');
  protected readonly rangesText = signal('');
  protected readonly angle = signal<Angle>(90);
  protected readonly scope = signal<'all' | 'some'>('all');
  protected readonly format = signal<PageFormat>('a4');
  protected readonly margin = signal<Margin>('small');
  protected readonly working = signal(false);
  protected readonly error = signal('');
  protected readonly notices = signal<string[]>([]);
  protected readonly result = signal<Result | null>(null);
  protected readonly dragOver = signal(false);
  protected readonly thumbs = signal<Thumbnail[]>([]);
  protected readonly hiddenPages = signal(0);
  protected readonly previewing = signal(false);
  protected readonly previewFailed = signal(false);
  private previewAbort: AbortController | null = null;

  protected readonly isImages = computed(() => this.mode() === 'images');
  protected readonly multi = computed(() => this.mode() === 'merge' || this.mode() === 'images');
  protected readonly accept = computed(() => (this.isImages() ? 'image/jpeg,image/png,image/webp' : 'application/pdf,.pdf'));
  protected readonly totalPages = computed(() => this.items().reduce((n, i) => n + i.pages, 0));

  private readonly needsRanges = computed(
    () => (this.mode() === 'split' && this.splitMode() !== 'every') || (this.mode() === 'rotate' && this.scope() === 'some'),
  );
  private readonly parsedRanges = computed(() => {
    const first = this.items()[0];
    if (!this.needsRanges() || !first) return null;
    return parsePageRanges(this.rangesText(), first.pages);
  });
  /** Shown only once the user has typed something. */
  protected readonly rangeError = computed(() => {
    const r = this.parsedRanges();
    if (!r || r.ok || !this.rangesText().trim()) return '';
    return this.t().errRange[r.error];
  });
  protected readonly canRun = computed(() => {
    if (this.working() || !this.items().length) return false;
    if (this.mode() === 'merge' && this.items().length < 2) return false;
    const r = this.parsedRanges();
    return !r || r.ok;
  });

  private nextId = 0;

  // --- Adding files -----------------------------------------------------------

  protected onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(true);
  }

  protected onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(false);
    const files = Array.from(event.dataTransfer?.files ?? []);
    if (files.length) void this.add(files);
  }

  protected onPick(target: HTMLInputElement): void {
    const files = Array.from(target.files ?? []);
    target.value = '';
    if (files.length) void this.add(files);
  }

  private async add(files: File[]): Promise<void> {
    const t = this.t();
    this.error.set('');
    this.notices.set([]);
    this.clearResult();
    if (!this.multi()) files = files.slice(0, 1);
    const max = this.isImages() ? MAX_IMAGES : MAX_PDF_FILES;
    const kept = this.multi() ? [...this.items()] : [];
    let total = kept.reduce((n, i) => n + i.file.size, 0);
    const notices: string[] = [];
    for (const file of files) {
      if (kept.length >= max) {
        notices.push(t.errCount);
        break;
      }
      const reason = await this.check(file, total);
      if (typeof reason === 'string') {
        notices.push(t.skipped(file.name, reason));
        continue;
      }
      total += file.size;
      kept.push(reason);
    }
    if (!this.multi() && kept.length) this.releaseItems();
    if (kept.length) {
      if (!this.multi()) this.rangesText.set('');
      this.items.set(kept);
    }
    // A single-file tool reports the problem as an error, not a side note.
    if (!this.multi() && notices.length && !kept.length) this.error.set(notices[0]);
    else this.notices.set(notices);
    if (notices.length) this.analytics.track('tool_error', TOOL_ID[this.mode()], this.lang());
  }

  /** The new item, or the reason the file was refused. */
  private async check(file: File, totalSoFar: number): Promise<Item | string> {
    const t = this.t();
    if (this.isImages()) {
      const kind = imageKind(file);
      if (!kind) return t.errType.image;
      if (file.size > MAX_IMAGE_BYTES) return t.errSize;
      if (totalSoFar + file.size > MAX_TOTAL_BYTES) return t.errTotal;
      return { id: this.nextId++, file, pages: 1, kind, thumb: URL.createObjectURL(file) };
    }
    if (!isPdfFile(file)) return t.errType.pdf;
    if (file.size > MAX_PDF_BYTES) return t.errSize;
    if (totalSoFar + file.size > MAX_TOTAL_BYTES) return t.errTotal;
    const bytes = new Uint8Array(await file.arrayBuffer());
    try {
      const doc = await (await loadOps()).loadPdf(bytes);
      return { id: this.nextId++, file, bytes, pages: doc.getPageCount() };
    } catch (e) {
      return this.pdfErrorText(e);
    }
  }

  // --- List editing -----------------------------------------------------------

  protected move(index: number, delta: number): void {
    const list = [...this.items()];
    const target = index + delta;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    this.items.set(list);
    this.clearResult();
  }

  protected remove(index: number): void {
    const list = [...this.items()];
    const [gone] = list.splice(index, 1);
    if (gone?.thumb) URL.revokeObjectURL(gone.thumb);
    this.items.set(list);
    this.clearResult();
  }

  // --- Options ------------------------------------------------------------------

  protected setSplitMode(m: SplitMode): void {
    this.splitMode.set(m);
    this.clearResult();
  }

  protected setRanges(value: string): void {
    this.rangesText.set(value);
    this.clearResult();
  }

  protected setAngle(value: number): void {
    this.angle.set(value === 180 || value === 270 ? value : 90);
    this.clearResult();
  }

  protected setScope(value: string): void {
    this.scope.set(value === 'some' ? 'some' : 'all');
    this.clearResult();
  }

  protected setFormat(value: string): void {
    this.format.set(value === 'letter' || value === 'fit' ? value : 'a4');
    this.clearResult();
  }

  protected setMargin(value: string): void {
    this.margin.set(value === 'none' || value === 'large' ? value : 'small');
    this.clearResult();
  }

  // --- Running ------------------------------------------------------------------

  protected async run(): Promise<void> {
    if (!this.canRun()) return;
    const tool = TOOL_ID[this.mode()];
    this.working.set(true);
    this.error.set('');
    this.clearResult();
    this.adsense.suppress('pdf-processing');
    try {
      const result = await this.produce();
      this.result.set(result);
      void this.showPreview(result.sources);
      this.analytics.track('tool_used', tool, this.lang());
    } catch (e) {
      this.error.set(e instanceof PdfToolError || (e as Error).message === 'image' ? this.pdfErrorText(e) : this.t().errUnknown);
      this.analytics.track('tool_error', tool, this.lang());
    } finally {
      this.working.set(false);
      this.adsense.release('pdf-processing');
    }
  }

  private async produce(): Promise<Result> {
    const items = this.items();
    const first = items[0];
    const ranges = this.parsedRanges();
    const fr = this.lang() === 'fr';
    const { imagesToPdf, mergePdfs, rotatePdf, splitPdf } = await loadOps();
    switch (this.mode()) {
      case 'merge': {
        const out = await mergePdfs(items.map((i) => i.bytes as Uint8Array));
        return { blob: pdfBlob(out.bytes), name: fr ? 'fusion.pdf' : 'merged.pdf', sources: [{ bytes: out.bytes }] };
      }
      case 'split': {
        const parts = await splitPdf(first.bytes as Uint8Array, this.splitMode(), ranges?.ok ? ranges.ranges : []);
        const base = baseName(first.file.name);
        if (parts.length === 1) return { blob: pdfBlob(parts[0].bytes), name: pdfName(base, parts[0].label), sources: [{ bytes: parts[0].bytes }] };
        const zip = zipSync(Object.fromEntries(parts.map((p) => [pdfName(base, p.label), p.bytes])), { level: 0 });
        return {
          blob: new Blob([zip as BlobPart], { type: 'application/zip' }),
          name: `${base}-${fr ? 'pages' : 'split'}.zip`,
          // One thumbnail per file of the archive: its first page, labelled with the file name.
          sources: parts.map((p) => ({ bytes: p.bytes, label: pdfName(base, p.label), pages: [1] })),
        };
      }
      case 'rotate': {
        const indices = this.scope() === 'some' && ranges?.ok ? rangeIndices(ranges.ranges) : null;
        const out = await rotatePdf(first.bytes as Uint8Array, this.angle(), indices);
        return { blob: pdfBlob(out.bytes), name: pdfName(baseName(first.file.name), fr ? 'pivote' : 'rotated'), sources: [{ bytes: out.bytes }] };
      }
      case 'images': {
        const images: PdfImage[] = [];
        for (const item of items) images.push(await toPdfImage(item.file, item.kind ?? 'jpg'));
        const bytes = await imagesToPdf(images, this.format(), this.margin());
        const name = items.length === 1 ? pdfName(baseName(items[0].file.name)) : 'images.pdf';
        return { blob: pdfBlob(bytes), name, sources: [{ bytes }] };
      }
    }
  }

  /** Saves the result: only on the user's click, after the preview. */
  protected download(): void {
    const r = this.result();
    if (!r) return;
    downloadBlob(r.blob, r.name);
    this.analytics.track('download', TOOL_ID[this.mode()], this.lang());
  }

  protected reset(): void {
    this.releaseItems();
    this.items.set([]);
    this.rangesText.set('');
    this.error.set('');
    this.notices.set([]);
    this.clearResult();
  }

  protected bytes(n: number): string {
    return formatBytes(n, this.lang());
  }

  private pdfErrorText(e: unknown): string {
    const t = this.t();
    if ((e as Error)?.message === 'image') return t.errImage;
    if (!(e instanceof PdfToolError)) return t.errInvalid;
    return e.code === 'encrypted' ? t.errEncrypted : e.code === 'empty' ? t.errEmpty : this.isImages() ? t.errImage : t.errInvalid;
  }

  private async showPreview(sources: PreviewSource[]): Promise<void> {
    const abort = new AbortController();
    this.previewAbort = abort;
    this.previewing.set(true);
    try {
      const { renderThumbnails } = await loadPreview();
      const { thumbs, hidden } = await renderThumbnails(sources, MAX_THUMBS, 160, abort.signal);
      if (abort.signal.aborted) {
        for (const th of thumbs) URL.revokeObjectURL(th.url);
        return;
      }
      this.thumbs.set(thumbs);
      this.hiddenPages.set(hidden);
    } catch {
      if (!abort.signal.aborted) this.previewFailed.set(true);
    } finally {
      if (this.previewAbort === abort) {
        this.previewAbort = null;
        this.previewing.set(false);
      }
    }
  }

  private clearResult(): void {
    this.previewAbort?.abort();
    this.previewAbort = null;
    this.previewing.set(false);
    this.previewFailed.set(false);
    for (const th of this.thumbs()) URL.revokeObjectURL(th.url);
    this.thumbs.set([]);
    this.hiddenPages.set(0);
    this.result.set(null);
  }

  private releaseItems(): void {
    for (const item of this.items()) if (item.thumb) URL.revokeObjectURL(item.thumb);
  }

  ngOnDestroy(): void {
    this.clearResult();
    this.releaseItems();
  }
}

function pdfBlob(bytes: Uint8Array): Blob {
  return new Blob([bytes as BlobPart], { type: 'application/pdf' });
}

/** Largest image redrawn in a canvas (browsers fail above this). */
const MAX_PIXELS = 50_000_000;

/**
 * JPEG and PNG are embedded as they are, without quality loss. Photos whose
 * EXIF data says "rotated" and WebP images are redrawn upright in a canvas
 * and stored as high-quality JPEG.
 */
async function toPdfImage(file: File, kind: ImageKind): Promise<PdfImage> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (kind === 'png') return { bytes, kind: 'png' };
  if (kind === 'jpg' && jpegOrientation(bytes) === 1) return { bytes, kind: 'jpg' };
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new Error('image');
  }
  try {
    if (bitmap.width * bitmap.height > MAX_PIXELS) throw new Error('image');
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('image');
    ctx.fillStyle = '#fff'; // JPEG has no transparency
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92));
    if (!blob) throw new Error('image');
    return { bytes: new Uint8Array(await blob.arrayBuffer()), kind: 'jpg' };
  } finally {
    bitmap.close();
  }
}
