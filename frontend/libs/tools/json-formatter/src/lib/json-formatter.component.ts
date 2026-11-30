import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { AnalyticsService } from '@toolvance/analytics';
import { Lang } from '@toolvance/content';
import { CopyButtonComponent, IconComponent, downloadBlob, formatBytes } from '@toolvance/shared-ui';
import { Indent, JsonError, formatJson, minifyJson } from './json-tools';

const MAX_FILE_BYTES = 50 * 1024 * 1024;

const I18N = {
  en: {
    input: 'JSON input',
    output: 'Result',
    placeholder: '{"paste": "your JSON here"}',
    format: 'Format',
    minify: 'Minify',
    validate: 'Validate',
    indent: 'Indentation',
    spaces: 'spaces',
    tab: 'Tab',
    sort: 'Sort keys alphabetically',
    open: 'Open a .json file',
    copy: 'Copy result',
    copied: 'Copied',
    download: 'Download .json',
    clear: 'Clear',
    valid: 'Valid JSON.',
    invalid: 'Invalid JSON',
    at: 'line {l}, column {c}',
    empty: 'Paste some JSON first.',
    unsafe: 'Warning: these integers exceed 9007199254740991 and are rounded by JavaScript. Quote them as strings to keep the exact value:',
    tooBig: 'This file is larger than 50 MB. Open a smaller file.',
    readError: 'The file could not be read.',
    size: 'Size',
    large: 'Large document: processing may take a moment.',
  },
  fr: {
    input: 'JSON à traiter',
    output: 'Résultat',
    placeholder: '{"collez": "votre JSON ici"}',
    format: 'Formater',
    minify: 'Minifier',
    validate: 'Valider',
    indent: 'Indentation',
    spaces: 'espaces',
    tab: 'Tabulation',
    sort: 'Trier les clés par ordre alphabétique',
    open: 'Ouvrir un fichier .json',
    copy: 'Copier le résultat',
    copied: 'Copié',
    download: 'Télécharger le .json',
    clear: 'Effacer',
    valid: 'JSON valide.',
    invalid: 'JSON invalide',
    at: 'ligne {l}, colonne {c}',
    empty: "Collez d'abord du JSON.",
    unsafe:
      'Attention : ces entiers dépassent 9007199254740991 et sont arrondis par JavaScript. Mettez-les entre guillemets pour conserver la valeur exacte :',
    tooBig: 'Ce fichier dépasse 50 Mo. Ouvrez un fichier plus petit.',
    readError: "Le fichier n'a pas pu être lu.",
    size: 'Taille',
    large: 'Document volumineux : le traitement peut prendre un instant.',
  },
};

type Mode = 'format' | 'minify' | 'validate';

const MAX_NUMBERED_LINES = 5000;

function numbered(text: string): string[] | null {
  if (!text) return null;
  const lines = text.split('\n');
  return lines.length <= MAX_NUMBERED_LINES ? lines : null;
}

@Component({
  selector: 'tv-json-formatter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CopyButtonComponent, IconComponent],
  template: `
    <div class="tool">
      <div class="toolbar">
        <div class="segmented" role="group" [attr.aria-label]="t().indent">
          @for (opt of indents; track opt) {
            <button type="button" [class.is-active]="indent() === opt" [attr.aria-pressed]="indent() === opt"
                    (click)="indent.set(opt)">
              {{ opt === 'tab' ? t().tab : opt + ' ' + t().spaces }}
            </button>
          }
        </div>
        <label class="check">
          <input type="checkbox" [checked]="sortKeys()" (change)="sortKeys.set($any($event.target).checked)" />
          <span>{{ t().sort }}</span>
        </label>
        <label class="btn btn--ghost btn--sm file-button">
          <tv-icon name="upload" [size]="16" /> {{ t().open }}
          <input type="file" accept=".json,application/json,text/plain" class="visually-hidden"
                 (change)="openFile($any($event.target))" />
        </label>
      </div>

      <div class="tool__columns">
        <div class="field">
          <label class="field__label" for="json-input">{{ t().input }}
            <span class="hint">· {{ t().size }} {{ size(input()) }}</span></label>
          <textarea id="json-input" class="textarea textarea--code" spellcheck="false" autocapitalize="off"
                    [placeholder]="t().placeholder" [value]="input()"
                    (input)="input.set($any($event.target).value)"></textarea>
        </div>
        <div class="field">
          <span class="field__label">{{ t().output }}
            @if (output()) {<span class="hint">· {{ t().size }} {{ size(output()) }}</span>}</span>
          <div class="code-view" tabindex="0" [attr.aria-label]="t().output">
            @if (error(); as err) {
              @if (inputLines(); as lines) {
                <ol class="code-lines">
                  @for (line of lines; track $index) {
                    <li [class.is-error]="$index + 1 === err.line">{{ line || ' ' }}</li>
                  }
                </ol>
              } @else {
                <pre class="code-plain">{{ input() }}</pre>
              }
            } @else if (outputLines(); as lines) {
              <ol class="code-lines">
                @for (line of lines; track $index) {
                  <li>{{ line || ' ' }}</li>
                }
              </ol>
            } @else {
              <pre class="code-plain">{{ output() }}</pre>
            }
          </div>
        </div>
      </div>

      <div aria-live="polite">
        @if (error(); as err) {
          <p class="alert alert--error" role="alert">
            <strong>{{ t().invalid }}</strong>
            @if (err.line) { — {{ location(err) }} }
            <br />{{ err.message }}
          </p>
        } @else if (status()) {
          <p class="alert alert--ok">{{ status() }}</p>
        }
        @if (unsafe().length) {
          <p class="alert alert--warn">{{ t().unsafe }} {{ unsafe().join(', ') }}</p>
        }
        @if (input().length > 2000000) {
          <p class="hint">{{ t().large }}</p>
        }
      </div>

      <div class="tool__actions">
        <button type="button" class="btn" (click)="run('format')">{{ t().format }}</button>
        <button type="button" class="btn btn--outline" (click)="run('minify')">{{ t().minify }}</button>
        <button type="button" class="btn btn--outline" (click)="run('validate')">{{ t().validate }}</button>
        <span class="tool__spacer"></span>
        <tv-copy-button [text]="output()" [label]="t().copy" [copiedLabel]="t().copied"
                        (copied)="analytics.track('copy', 'json-formatter', lang())" />
        <button type="button" class="btn btn--ghost btn--sm" [disabled]="!output()" (click)="download()">
          <tv-icon name="download" [size]="16" /> {{ t().download }}
        </button>
        <button type="button" class="btn btn--ghost btn--sm" [disabled]="!input()" (click)="clear()">{{ t().clear }}</button>
      </div>
    </div>
  `,
})
export class JsonFormatterComponent {
  readonly lang = input.required<Lang>();
  protected readonly analytics = inject(AnalyticsService);
  protected readonly t = computed(() => I18N[this.lang()]);
  protected readonly indents: Indent[] = [2, 4, 'tab'];

  protected readonly input = signal('');
  protected readonly output = signal('');
  protected readonly indent = signal<Indent>(2);
  protected readonly sortKeys = signal(false);
  protected readonly error = signal<JsonError | null>(null);
  protected readonly status = signal('');
  protected readonly unsafe = signal<string[]>([]);

  /** Line-numbered view, or null above MAX_NUMBERED_LINES (plain text renders much faster). */
  protected readonly outputLines = computed(() => numbered(this.output()));
  protected readonly inputLines = computed(() => numbered(this.input()));

  protected run(mode: Mode): void {
    if (!this.input().trim()) {
      this.error.set({ message: this.t().empty });
      return;
    }
    const result = mode === 'minify' ? minifyJson(this.input(), this.sortKeys()) : formatJson(this.input(), this.indent(), this.sortKeys());
    if (!result.ok) {
      this.error.set(result.error);
      this.output.set('');
      this.unsafe.set([]);
      this.status.set('');
      this.analytics.track('tool_error', 'json-formatter', this.lang());
      return;
    }
    this.error.set(null);
    this.unsafe.set(result.unsafeIntegers);
    this.status.set(this.t().valid);
    if (mode !== 'validate') this.output.set(result.output);
    this.analytics.track('tool_used', 'json-formatter', this.lang());
  }

  protected openFile(target: HTMLInputElement): void {
    const file = target.files?.[0];
    target.value = '';
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      this.error.set({ message: this.t().tooBig });
      return;
    }
    file.text().then(
      (text) => {
        this.input.set(text);
        this.run('format');
      },
      () => this.error.set({ message: this.t().readError }),
    );
  }

  protected download(): void {
    downloadBlob(new Blob([this.output()], { type: 'application/json' }), 'formatted.json');
    this.analytics.track('download', 'json-formatter', this.lang());
  }

  protected clear(): void {
    this.input.set('');
    this.output.set('');
    this.error.set(null);
    this.status.set('');
    this.unsafe.set([]);
  }

  protected location(err: JsonError): string {
    return this.t().at.replace('{l}', String(err.line)).replace('{c}', String(err.column ?? '?'));
  }

  protected size(text: string): string {
    return formatBytes(new Blob([text]).size, this.lang());
  }
}
