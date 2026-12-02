import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { AnalyticsService } from '@toolvance/analytics';
import { Lang } from '@toolvance/content';
import { CopyButtonComponent, IconComponent, downloadBlob, formatBytes } from '@toolvance/shared-ui';
import { findingMessage } from './messages';
import {
  Finding,
  Level,
  MAX_ARCHIVE_BYTES,
  SkillReport,
  Surface,
  canRepackage,
  hasErrors,
  inspectSkillMarkdown,
  inspectSkillZip,
  repackage,
  surfaceStatus,
} from './skill-check';

const TOOL = 'skill-validator';

const EXAMPLE = `---
name: writing-release-notes
description: Turns a list of merged pull requests into clear, user-facing release notes. Use when the user asks for release notes, a changelog or a summary of what shipped.
---

# Writing release notes

1. Group the changes into New, Improved and Fixed.
2. Write one sentence per change, from the user's point of view.
3. Leave out internal refactors and dependency bumps.
`;

const I18N = {
  en: {
    tabFile: 'Check a .zip or SKILL.md',
    tabPaste: 'Paste SKILL.md',
    drop: 'Drop your skill here',
    or: 'or',
    choose: 'Choose a file',
    accepted: '.zip archive or SKILL.md file · up to 10 MB · never uploaded',
    pasteLabel: 'SKILL.md content',
    example: 'Load an example',
    check: 'Check',
    empty: 'Paste the content of a SKILL.md first.',
    working: 'Reading the archive…',
    readError: 'The file could not be read.',
    tooBig: 'This file is larger than 10 MB, the maximum for a skill.',
    wrongType: 'Choose a .zip archive or a .md file.',
    valid: 'Valid skill: no blocking problem found.',
    invalid: '{n} blocking problem(s): Claude will refuse this skill until they are fixed.',
    surfaces: 'Where it can be installed',
    surface: { 'claude-apps': 'Claude apps (claude.ai)', 'claude-api': 'Claude API', 'claude-code': 'Claude Code' } as Record<Surface, string>,
    status: { ok: 'Ready', warn: 'Works, with remarks', fail: 'Refused' },
    levels: { error: 'Errors', warning: 'Warnings', info: 'Notes' } as Record<Level, string>,
    none: 'Nothing to report.',
    summary: 'Summary',
    name: 'Name',
    description: 'Description',
    chars: 'characters',
    files: 'Files',
    size: 'Size',
    archive: 'archive',
    unpacked: 'unpacked',
    bodyLines: 'SKILL.md body',
    lines: 'lines',
    content: 'Content',
    repackTitle: 'Upload-ready .zip',
    repackText: 'We can rebuild the archive for you: one folder named after the skill, SKILL.md in uppercase, system files removed. Done in your browser.',
    repack: 'Download the fixed .zip',
    report: 'Copy the report',
    copied: 'Copied',
    another: 'Check another skill',
  },
  fr: {
    tabFile: 'Vérifier un .zip ou un SKILL.md',
    tabPaste: 'Coller un SKILL.md',
    drop: 'Déposez votre skill ici',
    or: 'ou',
    choose: 'Choisir un fichier',
    accepted: 'Archive .zip ou fichier SKILL.md · 10 Mo maximum · jamais envoyé',
    pasteLabel: 'Contenu de SKILL.md',
    example: 'Charger un exemple',
    check: 'Vérifier',
    empty: "Collez d'abord le contenu d'un SKILL.md.",
    working: "Lecture de l'archive…",
    readError: "Le fichier n'a pas pu être lu.",
    tooBig: 'Ce fichier dépasse 10 Mo, le maximum pour un skill.',
    wrongType: 'Choisissez une archive .zip ou un fichier .md.',
    valid: 'Skill valide : aucun problème bloquant.',
    invalid: '{n} problème(s) bloquant(s) : Claude refusera ce skill tant qu\'ils ne sont pas corrigés.',
    surfaces: 'Où il peut être installé',
    surface: { 'claude-apps': 'Applications Claude (claude.ai)', 'claude-api': 'API Claude', 'claude-code': 'Claude Code' } as Record<Surface, string>,
    status: { ok: 'Prêt', warn: 'Fonctionne, avec remarques', fail: 'Refusé' },
    levels: { error: 'Erreurs', warning: 'Avertissements', info: 'Remarques' } as Record<Level, string>,
    none: 'Rien à signaler.',
    summary: 'Résumé',
    name: 'Nom',
    description: 'Description',
    chars: 'caractères',
    files: 'Fichiers',
    size: 'Taille',
    archive: 'archive',
    unpacked: 'décompressé',
    bodyLines: 'Corps de SKILL.md',
    lines: 'lignes',
    content: 'Contenu',
    repackTitle: '.zip prêt à importer',
    repackText: "Nous pouvons reconstruire l'archive pour vous : un dossier au nom du skill, SKILL.md en majuscules, fichiers système retirés. Le tout dans votre navigateur.",
    repack: 'Télécharger le .zip corrigé',
    report: 'Copier le rapport',
    copied: 'Copié',
    another: 'Vérifier un autre skill',
  },
};

const LEVELS: Level[] = ['error', 'warning', 'info'];
const SURFACES: Surface[] = ['claude-apps', 'claude-api', 'claude-code'];

/** "Use `name`" -> [{code:false,text:'Use '},{code:true,text:'name'}] */
function segments(text: string): { code: boolean; text: string }[] {
  return text.split('`').map((part, i) => ({ code: i % 2 === 1, text: part })).filter((s) => s.text);
}

@Component({
  selector: 'tv-skill-validator',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CopyButtonComponent, IconComponent],
  template: `
    <div class="tool">
      @if (!report()) {
        <div class="tabs" role="tablist">
          <button type="button" role="tab" [class.is-active]="mode() === 'file'" [attr.aria-selected]="mode() === 'file'"
                  (click)="mode.set('file')">{{ t().tabFile }}</button>
          <button type="button" role="tab" [class.is-active]="mode() === 'paste'" [attr.aria-selected]="mode() === 'paste'"
                  (click)="mode.set('paste')">{{ t().tabPaste }}</button>
        </div>

        @if (mode() === 'file') {
          <label class="dropzone" [class.is-over]="dragOver()" (dragover)="onDragOver($event)"
                 (dragleave)="dragOver.set(false)" (drop)="onDrop($event)">
            <tv-icon name="upload" [size]="48" />
            <span class="dropzone__title">{{ t().drop }}</span>
            <span class="hint">{{ t().or }}</span>
            <span class="btn">{{ t().choose }}</span>
            <input type="file" class="visually-hidden" accept=".zip,.md,application/zip,text/markdown"
                   (change)="onPick($any($event.target))" />
            <span class="hint">{{ t().accepted }}</span>
          </label>
        } @else {
          <div class="field">
            <label class="field__label" for="skill-md">{{ t().pasteLabel }}</label>
            <textarea id="skill-md" class="textarea textarea--code textarea--xl" spellcheck="false" autocapitalize="off"
                      placeholder="---&#10;name: my-skill&#10;description: ...&#10;---" [value]="text()"
                      (input)="text.set($any($event.target).value)"></textarea>
          </div>
          <div class="tool__actions">
            <button type="button" class="btn" (click)="checkText()">{{ t().check }}</button>
            <button type="button" class="btn btn--ghost btn--sm" (click)="text.set(example)">{{ t().example }}</button>
          </div>
        }
        <div aria-live="polite">
          @if (working()) { <p class="hint">{{ t().working }}</p> }
          @if (error()) { <p class="alert alert--error" role="alert">{{ error() }}</p> }
        </div>
      } @else {
        @let r = report()!;
        <div aria-live="polite">
          @if (errorCount() === 0) {
            <p class="alert alert--ok"><strong>{{ t().valid }}</strong></p>
          } @else {
            <p class="alert alert--error" role="alert"><strong>{{ invalidText() }}</strong></p>
          }
        </div>

        <h3 class="tool__subtitle">{{ t().surfaces }}</h3>
        <dl class="stats stats--inline skill-surfaces">
          @for (s of surfaces; track s) {
            <div [class]="'stat surface surface--' + statuses()[s]">
              <dt>{{ t().surface[s] }}</dt>
              <dd><tv-icon [name]="statuses()[s] === 'fail' ? 'close' : 'check'" [size]="16" /> {{ t().status[statuses()[s]] }}</dd>
            </div>
          }
        </dl>

        @for (level of levels; track level) {
          @if (byLevel()[level].length) {
            <h3 class="tool__subtitle">{{ t().levels[level] }} ({{ byLevel()[level].length }})</h3>
            <ul class="findings">
              @for (f of byLevel()[level]; track $index) {
                @let m = message(f);
                <li [class]="'finding finding--' + level">
                  <p class="finding__text">
                    @for (s of segs(m.text); track $index) { @if (s.code) {<code>{{ s.text }}</code>} @else {<span>{{ s.text }}</span>} }
                  </p>
                  @if (m.fix) {
                    <p class="finding__fix">
                      @for (s of segs(m.fix); track $index) { @if (s.code) {<code>{{ s.text }}</code>} @else {<span>{{ s.text }}</span>} }
                    </p>
                  }
                </li>
              }
            </ul>
          }
        }

        @if (repackable()) {
          <div class="card repack">
            <p class="card__title">{{ t().repackTitle }}</p>
            <p>{{ t().repackText }}</p>
            <button type="button" class="btn" (click)="downloadFixed()">
              <tv-icon name="download" [size]="16" /> {{ t().repack }}
            </button>
          </div>
        }

        <div class="tool__columns">
          <div>
            <h3 class="tool__subtitle">{{ t().summary }}</h3>
            <dl class="stats">
              @if (r.name) { <div class="stat"><dt>{{ t().name }}</dt><dd><code>{{ r.name }}</code></dd></div> }
              @if (r.description) {
                <div class="stat"><dt>{{ t().description }} · {{ descriptionLength() }} {{ t().chars }}</dt><dd>{{ r.description }}</dd></div>
              }
              <div class="stat"><dt>{{ t().size }}</dt>
                <dd>{{ bytes(r.archiveSize) }} {{ t().archive }}@if (r.source === 'zip') { · {{ bytes(r.uncompressedSize) }} {{ t().unpacked }}}</dd></div>
              @if (r.frontmatter) { <div class="stat"><dt>{{ t().bodyLines }}</dt><dd>{{ r.bodyLines }} {{ t().lines }}</dd></div> }
            </dl>
          </div>
          @if (r.files.length) {
            <div>
              <h3 class="tool__subtitle">{{ t().files }} ({{ r.files.length }})</h3>
              <ul class="file-list">
                @for (f of r.files.slice(0, 200); track f.path) {
                  <li><code>{{ f.path }}</code> <span>{{ bytes(f.size) }}</span></li>
                }
              </ul>
            </div>
          }
        </div>

        <div class="tool__actions">
          <button type="button" class="btn" (click)="reset()"><tv-icon name="refresh" [size]="16" /> {{ t().another }}</button>
          <span class="tool__spacer"></span>
          <tv-copy-button [text]="reportText()" [label]="t().report" [copiedLabel]="t().copied"
                          (copied)="analytics.track('copy', tool, lang())" />
        </div>
      }
    </div>
  `,
})
export class SkillValidatorComponent {
  readonly lang = input.required<Lang>();
  protected readonly analytics = inject(AnalyticsService);
  protected readonly t = computed(() => I18N[this.lang()]);
  protected readonly tool = TOOL;
  protected readonly example = EXAMPLE;
  protected readonly levels = LEVELS;
  protected readonly surfaces = SURFACES;
  protected readonly segs = segments;

  protected readonly mode = signal<'file' | 'paste'>('file');
  protected readonly text = signal('');
  protected readonly dragOver = signal(false);
  protected readonly working = signal(false);
  protected readonly error = signal('');
  protected readonly report = signal<SkillReport | null>(null);
  private source: Uint8Array | string | null = null;
  private fileName = '';

  protected readonly errorCount = computed(() => this.report()?.findings.filter((f) => f.level === 'error').length ?? 0);
  protected readonly invalidText = computed(() => this.t().invalid.replace('{n}', String(this.errorCount())));
  protected readonly statuses = computed(() => {
    const r = this.report();
    return r ? surfaceStatus(r) : surfaceStatus(inspectSkillMarkdown(''));
  });
  protected readonly repackable = computed(() => {
    const r = this.report();
    return !!r && canRepackage(r);
  });
  protected readonly descriptionLength = computed(() => {
    const d = this.report()?.frontmatter?.['description'];
    return typeof d === 'string' ? d.length : 0;
  });
  protected readonly byLevel = computed(() => {
    const findings = this.report()?.findings ?? [];
    return Object.fromEntries(LEVELS.map((l) => [l, findings.filter((f) => f.level === l)])) as Record<Level, Finding[]>;
  });
  protected readonly reportText = computed(() => {
    const r = this.report();
    if (!r) return '';
    const t = this.t();
    const lines = [
      `${this.fileName || 'SKILL.md'} — ${this.errorCount() ? this.invalidText() : t.valid}`,
      ...SURFACES.map((s) => `${t.surface[s]}: ${t.status[this.statuses()[s]]}`),
    ];
    for (const f of r.findings) {
      const m = findingMessage(f, this.lang());
      lines.push(`[${f.level}] ${m.text}${m.fix ? ' → ' + m.fix : ''}`);
    }
    return lines.join('\n');
  });

  protected message(f: Finding) {
    return findingMessage(f, this.lang());
  }

  protected bytes(n: number): string {
    return formatBytes(n, this.lang());
  }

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

  protected checkText(): void {
    if (!this.text().trim()) {
      this.error.set(this.t().empty);
      return;
    }
    this.fileName = 'SKILL.md';
    this.show(inspectSkillMarkdown(this.text()), this.text());
  }

  private load(file: File): void {
    this.error.set('');
    const lower = file.name.toLowerCase();
    const isZip = lower.endsWith('.zip') || lower.endsWith('.skill');
    if (!isZip && !lower.endsWith('.md')) {
      this.error.set(this.t().wrongType);
      return;
    }
    if (file.size > MAX_ARCHIVE_BYTES) {
      this.error.set(this.t().tooBig);
      return;
    }
    this.working.set(true);
    this.fileName = file.name;
    const read = isZip
      ? file.arrayBuffer().then((buf) => {
          const bytes = new Uint8Array(buf);
          this.show(inspectSkillZip(bytes), bytes);
        })
      : file.text().then((text) => this.show(inspectSkillMarkdown(text), text));
    read
      .catch(() => this.error.set(this.t().readError))
      .finally(() => this.working.set(false));
  }

  private show(report: SkillReport, source: Uint8Array | string): void {
    this.source = source;
    this.report.set(report);
    this.analytics.track(hasErrors(report) ? 'tool_error' : 'tool_used', TOOL, this.lang());
  }

  protected downloadFixed(): void {
    const r = this.report();
    if (!r || this.source === null) return;
    const zip = repackage(r, this.source);
    downloadBlob(new Blob([zip as Uint8Array<ArrayBuffer>], { type: 'application/zip' }), `${r.name}.zip`);
    this.analytics.track('download', TOOL, this.lang());
  }

  protected reset(): void {
    this.report.set(null);
    this.source = null;
    this.error.set('');
  }
}
