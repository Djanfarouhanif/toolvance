/**
 * Browser-side inspection of a Claude Agent Skill (.zip archive or a single SKILL.md).
 * Port of backend/apps/skills/validation.py: keep both in sync.
 *
 * Rules follow Anthropic's documentation (checked 2026-12-01):
 * - https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
 * - https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
 * - https://platform.claude.com/docs/en/build-with-claude/skills-guide (30 MB limit)
 * - https://agentskills.io/specification
 * - https://code.claude.com/docs/en/skills (Claude Code-only frontmatter keys)
 * - https://support.claude.com/en/articles/12512198-how-to-create-custom-skills
 *
 * Nothing is uploaded: the archive is read in memory, never executed.
 */
import { unzipSync, zipSync } from 'fflate';
import { load as loadYaml } from 'js-yaml';

export const MAX_ARCHIVE_BYTES = 10 * 1024 * 1024;
export const MAX_UNCOMPRESSED_BYTES = 30 * 1024 * 1024;
export const MAX_FILES = 500;
const MAX_RATIO = 100;
const MAX_SCANNED_BYTES = 1_000_000;

const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const XML_TAG_RE = /<[^>]+>/;
const RESERVED_WORDS = ['anthropic', 'claude'];
const PORTABLE_KEYS = new Set(['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools']);
const CLAUDE_CODE_KEYS = new Set([
  'when_to_use', 'argument-hint', 'arguments', 'disable-model-invocation', 'user-invocable', 'disallowed-tools',
  'model', 'effort', 'context', 'agent', 'background', 'hooks', 'paths', 'shell',
]);
const JUNK_RE = /(^|\/)(__MACOSX\/|\.DS_Store$|Thumbs\.db$|\.git\/)/;
const SCRIPT_EXT = ['.py', '.sh', '.bash', '.js', '.mjs', '.ts', '.ps1', '.bat', '.cmd', '.rb', '.pl', '.php', '.exe'];
const NETWORK_RE = /https?:\/\/|\brequests\.|\burllib\b|\bcurl\b|\bwget\b|\bfetch\(|\bhttpx\b|\bsocket\b/;
const SECRET_RE = /sk-ant-[A-Za-z0-9_-]{10,}|\bsk-[A-Za-z0-9]{20,}|\bAKIA[0-9A-Z]{16}\b|\bghp_[A-Za-z0-9]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY-----/;
const SECRET_ASSIGN_RE = /\b(api[_-]?key|secret|password)\s*[:=]\s*['"][^'"\s]{8,}['"]/i;

export type Level = 'error' | 'warning' | 'info';

export type FindingCode =
  | 'archive-size' | 'not-zip' | 'too-many-files' | 'backslash' | 'path-traversal' | 'symlink' | 'encrypted'
  | 'zip-bomb' | 'junk-file' | 'uncompressed-size' | 'skill-md-missing' | 'no-root-folder' | 'skill-md-case'
  | 'skill-md-encoding' | 'secret' | 'frontmatter-missing' | 'frontmatter-yaml' | 'frontmatter-type'
  | 'name-missing' | 'name-length' | 'name-format' | 'name-reserved' | 'name-folder' | 'description-missing'
  | 'description-length' | 'description-apps' | 'description-xml' | 'description-person' | 'description-trigger'
  | 'compatibility' | 'metadata' | 'claude-code-keys' | 'unknown-keys' | 'body-length' | 'scripts' | 'network'
  | 'single-file';

export interface Finding {
  level: Level;
  code: FindingCode;
  /** Values interpolated into the localized message ({path}, {count}, ...). */
  params?: Record<string, string | number>;
}

export interface SkillFile {
  path: string;
  size: number;
}

export interface SkillReport {
  source: 'zip' | 'markdown';
  name: string;
  description: string;
  frontmatter: Record<string, unknown> | null;
  body: string;
  bodyLines: number;
  rootFolder: string;
  skillPath: string;
  files: SkillFile[];
  archiveSize: number;
  uncompressedSize: number;
  hasScripts: boolean;
  networkAccess: boolean;
  findings: Finding[];
}

export type Surface = 'claude-apps' | 'claude-api' | 'claude-code';
export type SurfaceStatus = 'ok' | 'warn' | 'fail';

function emptyReport(source: SkillReport['source']): SkillReport {
  return {
    source, name: '', description: '', frontmatter: null, body: '', bodyLines: 0, rootFolder: '', skillPath: '',
    files: [], archiveSize: 0, uncompressedSize: 0, hasScripts: false, networkAccess: false, findings: [],
  };
}

function add(report: SkillReport, level: Level, code: FindingCode, params?: Finding['params']): void {
  report.findings.push(params ? { level, code, params } : { level, code });
}

export function hasErrors(report: SkillReport): boolean {
  return report.findings.some((f) => f.level === 'error');
}

const isScript = (path: string) => SCRIPT_EXT.some((ext) => path.toLowerCase().endsWith(ext));
const basename = (path: string) => path.slice(path.lastIndexOf('/') + 1);

/** Split "---\nyaml\n---\nbody". The opening line must be "---". */
export function splitFrontmatter(text: string): { yaml: string | null; body: string } {
  const clean = text.replace(/^\uFEFF/, '');
  const lines = clean.split(/\r?\n/);
  if (!lines.length || lines[0].trim() !== '---') return { yaml: null, body: clean };
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '---') {
      return { yaml: lines.slice(1, i).join('\n'), body: lines.slice(i + 1).join('\n').replace(/^\n+/, '') };
    }
  }
  return { yaml: null, body: clean };
}

function checkFrontmatter(report: SkillReport, data: Record<string, unknown>): void {
  const name = data['name'];
  const description = data['description'];

  if (typeof name !== 'string' || !name.trim()) {
    add(report, 'error', 'name-missing');
  } else {
    report.name = name.trim();
    if (report.name.length > 64) add(report, 'error', 'name-length', { count: report.name.length });
    if (!NAME_RE.test(report.name)) add(report, 'error', 'name-format');
    for (const word of RESERVED_WORDS) {
      if (report.name.includes(word)) add(report, 'error', 'name-reserved', { word });
    }
    if (report.rootFolder && report.rootFolder !== report.name) {
      add(report, 'warning', 'name-folder', { folder: report.rootFolder, name: report.name });
    }
  }

  if (typeof description !== 'string' || !description.trim()) {
    add(report, 'error', 'description-missing');
  } else {
    report.description = description.split(/\s+/).filter(Boolean).join(' ');
    if (description.length > 1024) add(report, 'error', 'description-length', { count: description.length });
    else if (description.length > 200) add(report, 'warning', 'description-apps', { count: description.length });
    if (XML_TAG_RE.test(description)) add(report, 'error', 'description-xml');
    if (/^(i|you)\b/i.test(report.description)) add(report, 'warning', 'description-person');
    if (!/\b(use|used|when)\b/i.test(report.description)) add(report, 'info', 'description-trigger');
  }

  if ('compatibility' in data) {
    const c = data['compatibility'];
    if (typeof c !== 'string' || c.length < 1 || c.length > 500) add(report, 'error', 'compatibility');
  }
  if ('metadata' in data) {
    const m = data['metadata'];
    const ok = !!m && typeof m === 'object' && !Array.isArray(m)
      && Object.values(m as Record<string, unknown>).every((v) => typeof v === 'string');
    if (!ok) add(report, 'error', 'metadata');
  }

  const extra = Object.keys(data).filter((k) => !PORTABLE_KEYS.has(k));
  const codeOnly = extra.filter((k) => CLAUDE_CODE_KEYS.has(k)).sort();
  const unknown = extra.filter((k) => !CLAUDE_CODE_KEYS.has(k)).sort();
  if (codeOnly.length) add(report, 'warning', 'claude-code-keys', { keys: codeOnly.join(', ') });
  if (unknown.length) add(report, 'error', 'unknown-keys', { keys: unknown.join(', ') });
}

/** Frontmatter + body checks, shared by the .zip and the single-file paths. */
function checkSkillMd(report: SkillReport, text: string): void {
  const { yaml, body } = splitFrontmatter(text);
  report.body = body;
  report.bodyLines = body ? body.split('\n').length : 0;
  if (yaml === null) {
    add(report, 'error', 'frontmatter-missing');
    return;
  }
  let data: unknown;
  try {
    data = loadYaml(yaml) ?? {};
  } catch (err) {
    add(report, 'error', 'frontmatter-yaml', { detail: err instanceof Error ? err.message.split('\n')[0] : String(err) });
    return;
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    add(report, 'error', 'frontmatter-type');
    return;
  }
  report.frontmatter = data as Record<string, unknown>;
  checkFrontmatter(report, report.frontmatter);
  if (report.bodyLines > 500) add(report, 'warning', 'body-length', { count: report.bodyLines });
}

/** Inspect a SKILL.md pasted or opened on its own. */
export function inspectSkillMarkdown(text: string): SkillReport {
  const report = emptyReport('markdown');
  report.skillPath = 'SKILL.md';
  report.archiveSize = new TextEncoder().encode(text).length;
  report.uncompressedSize = report.archiveSize;
  report.files = [{ path: 'SKILL.md', size: report.archiveSize }];
  if (SECRET_RE.test(text) || SECRET_ASSIGN_RE.test(text)) add(report, 'error', 'secret', { path: 'SKILL.md' });
  checkSkillMd(report, text);
  add(report, 'info', 'single-file');
  return report;
}

interface ZipEntry {
  path: string;
  flags: number;
  compressedSize: number;
  size: number;
  symlink: boolean;
  directory: boolean;
}

/** Read the central directory (names, sizes, flags, unix mode) without decompressing anything. */
export function readZipEntries(bytes: Uint8Array): ZipEntry[] | null {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const minEocd = Math.max(0, bytes.length - 22 - 0xffff);
  let eocd = -1;
  for (let i = bytes.length - 22; i >= minEocd; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) return null;
  const count = view.getUint16(eocd + 10, true);
  const cdOffset = view.getUint32(eocd + 16, true);
  if (count === 0xffff || cdOffset === 0xffffffff || cdOffset >= bytes.length) return null; // ZIP64 or corrupt
  const decoder = new TextDecoder('utf-8');
  const entries: ZipEntry[] = [];
  let p = cdOffset;
  for (let n = 0; n < count; n++) {
    if (p + 46 > bytes.length || view.getUint32(p, true) !== 0x02014b50) return null;
    const host = view.getUint16(p + 4, true) >> 8;
    const nameLen = view.getUint16(p + 28, true);
    const extraLen = view.getUint16(p + 30, true);
    const commentLen = view.getUint16(p + 32, true);
    const external = view.getUint32(p + 38, true);
    const path = decoder.decode(bytes.subarray(p + 46, p + 46 + nameLen));
    const mode = external >>> 16;
    entries.push({
      path,
      flags: view.getUint16(p + 8, true),
      compressedSize: view.getUint32(p + 20, true),
      size: view.getUint32(p + 24, true),
      symlink: host === 3 && (mode & 0o170000) === 0o120000,
      directory: path.endsWith('/'),
    });
    p += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}

/** Inspect a .zip skill archive. */
export function inspectSkillZip(bytes: Uint8Array): SkillReport {
  const report = emptyReport('zip');
  report.archiveSize = bytes.length;
  if (bytes.length > MAX_ARCHIVE_BYTES) {
    add(report, 'error', 'archive-size');
    return report;
  }
  const all = readZipEntries(bytes);
  if (!all) {
    add(report, 'error', 'not-zip');
    return report;
  }
  const entries = all.filter((e) => !e.directory);
  if (entries.length > MAX_FILES) {
    add(report, 'error', 'too-many-files', { count: entries.length, max: MAX_FILES });
    return report;
  }

  const kept: ZipEntry[] = [];
  for (const e of entries) {
    const path = e.path;
    if (path.includes('\\')) add(report, 'error', 'backslash', { path });
    const parts = path.split('/');
    if (path.startsWith('/') || /^[A-Za-z]:/.test(path) || parts.includes('..')) add(report, 'error', 'path-traversal', { path });
    if (e.symlink) add(report, 'error', 'symlink', { path });
    if (e.flags & 0x1) add(report, 'error', 'encrypted', { path });
    if (e.compressedSize && e.size / e.compressedSize > MAX_RATIO && e.size > 1_000_000) add(report, 'error', 'zip-bomb', { path });
    if (JUNK_RE.test(path)) {
      add(report, 'warning', 'junk-file', { path });
      continue;
    }
    kept.push(e);
    report.uncompressedSize += e.size;
    report.files.push({ path, size: e.size });
    if (isScript(path)) report.hasScripts = true;
  }
  if (report.uncompressedSize > MAX_UNCOMPRESSED_BYTES) add(report, 'error', 'uncompressed-size');
  if (hasErrors(report)) return report;

  // SKILL.md: at the root, or at the top of a single enclosing folder.
  const paths = kept.map((e) => e.path);
  const topLevels = new Set(paths.map((p) => p.split('/')[0]));
  let candidates = paths.filter((p) => p.toLowerCase() === 'skill.md');
  if (!candidates.length && topLevels.size === 1) {
    const folder = [...topLevels][0];
    candidates = paths.filter((p) => p.toLowerCase() === `${folder.toLowerCase()}/skill.md`);
    report.rootFolder = candidates.length ? folder : '';
  }
  if (!candidates.length) {
    add(report, 'error', 'skill-md-missing');
    return report;
  }
  report.skillPath = candidates[0];
  if (!report.rootFolder) add(report, 'warning', 'no-root-folder');
  if (basename(report.skillPath) !== 'SKILL.md') add(report, 'warning', 'skill-md-case', { path: report.skillPath });

  // Decompress only the text we scan: SKILL.md and files up to 1 MB.
  const scanned = new Set(kept.filter((e) => e.size <= MAX_SCANNED_BYTES || e.path === report.skillPath).map((e) => e.path));
  let contents: Record<string, Uint8Array>;
  try {
    contents = unzipSync(bytes, { filter: (f) => scanned.has(f.name) });
  } catch {
    add(report, 'error', 'not-zip');
    return report;
  }
  const strict = new TextDecoder('utf-8', { fatal: true });
  let skillText: string | null = null;
  for (const path of scanned) {
    const data = contents[path];
    if (!data) continue;
    let text: string;
    try {
      text = strict.decode(data);
    } catch {
      if (path === report.skillPath) {
        add(report, 'error', 'skill-md-encoding');
        return report;
      }
      continue; // binary file
    }
    if (path === report.skillPath) skillText = text;
    if (isScript(path) && NETWORK_RE.test(text)) report.networkAccess = true;
    if (SECRET_RE.test(text) || SECRET_ASSIGN_RE.test(text)) add(report, 'error', 'secret', { path });
  }
  if (skillText === null) {
    add(report, 'error', 'skill-md-missing');
    return report;
  }

  checkSkillMd(report, skillText);
  if (report.hasScripts) add(report, 'info', 'scripts');
  if (report.networkAccess) add(report, 'info', 'network');
  return report;
}

/** Where the skill can be installed, given the findings. */
export function surfaceStatus(report: SkillReport): Record<Surface, SurfaceStatus> {
  const has = (code: FindingCode) => report.findings.some((f) => f.code === code);
  if (hasErrors(report)) return { 'claude-apps': 'fail', 'claude-api': 'fail', 'claude-code': 'fail' };
  const codeKeys = has('claude-code-keys');
  return {
    'claude-apps': codeKeys ? 'fail' : has('description-apps') || has('no-root-folder') || has('single-file') ? 'warn' : 'ok',
    'claude-api': codeKeys ? 'fail' : has('network') ? 'warn' : 'ok',
    'claude-code': 'ok',
  };
}

/** True when a repackaged .zip would fix something (folder layout, junk files, SKILL.md case, single file). */
export function canRepackage(report: SkillReport): boolean {
  if (hasErrors(report) || !report.name) return false;
  const fixable: FindingCode[] = ['no-root-folder', 'junk-file', 'skill-md-case', 'name-folder', 'single-file'];
  return report.findings.some((f) => fixable.includes(f.code));
}

/**
 * Build an upload-ready archive: one folder named like the skill at the root, SKILL.md in uppercase,
 * system files removed. `source` is the original .zip, or the SKILL.md text.
 */
export function repackage(report: SkillReport, source: Uint8Array | string): Uint8Array {
  const folder = report.name;
  const out: Record<string, Uint8Array> = {};
  if (typeof source === 'string') {
    out[`${folder}/SKILL.md`] = new TextEncoder().encode(source);
  } else {
    const keep = new Set(report.files.map((f) => f.path));
    const files = unzipSync(source, { filter: (f) => keep.has(f.name) });
    const prefix = report.rootFolder ? report.rootFolder + '/' : '';
    for (const [path, data] of Object.entries(files)) {
      let rel = prefix && path.startsWith(prefix) ? path.slice(prefix.length) : path;
      if (path === report.skillPath) rel = 'SKILL.md';
      out[`${folder}/${rel}`] = data;
    }
  }
  return zipSync(out, { level: 9 });
}
