import { unzipSync, zipSync } from 'fflate';
import { findingMessage } from './messages';
import { canRepackage, inspectSkillMarkdown, inspectSkillZip, repackage, splitFrontmatter, surfaceStatus } from './skill-check';

const enc = (s: string) => new TextEncoder().encode(s);
const GOOD = `---
name: writing-release-notes
description: Turns merged pull requests into release notes. Use when the user asks for a changelog.
---

# Release notes
Body.
`;
const codes = (r: { findings: { code: string }[] }) => r.findings.map((f) => f.code);

describe('splitFrontmatter', () => {
  it('splits yaml and body, with BOM and CRLF', () => {
    const { yaml, body } = splitFrontmatter('﻿---\r\nname: a\r\n---\r\n\r\nHello');
    expect(yaml).toBe('name: a');
    expect(body).toBe('Hello');
  });
  it('returns null without an opening line', () => {
    expect(splitFrontmatter('# Title').yaml).toBeNull();
  });
});

describe('inspectSkillMarkdown', () => {
  it('accepts a valid SKILL.md', () => {
    const r = inspectSkillMarkdown(GOOD);
    expect(r.name).toBe('writing-release-notes');
    expect(r.findings.filter((f) => f.level === 'error')).toEqual([]);
    expect(codes(r)).toContain('single-file');
    expect(surfaceStatus(r)['claude-code']).toBe('ok');
    expect(canRepackage(r)).toBe(true);
  });

  it('flags the documented name and description rules', () => {
    const r = inspectSkillMarkdown(`---\nname: my_claude skill\ndescription: I can do <b>things</b>\nfoo: 1\nmodel: opus\n---\nx`);
    expect(codes(r)).toEqual(
      expect.arrayContaining(['name-format', 'name-reserved', 'description-xml', 'description-person', 'description-trigger', 'unknown-keys', 'claude-code-keys']),
    );
    expect(surfaceStatus(r)['claude-api']).toBe('fail');
  });

  it('reports a missing frontmatter and bad YAML', () => {
    expect(codes(inspectSkillMarkdown('# Only a title'))).toContain('frontmatter-missing');
    expect(codes(inspectSkillMarkdown('---\nname: a\ndescription: Does X: Y: Z\n  bad: [\n---\n'))).toContain('frontmatter-yaml');
  });

  it('warns about long descriptions for the Claude apps', () => {
    const r = inspectSkillMarkdown(`---\nname: long-one\ndescription: ${'Use when needed. '.repeat(20)}\n---\n`);
    expect(codes(r)).toContain('description-apps');
    expect(surfaceStatus(r)['claude-apps']).toBe('warn');
  });

  it('detects secrets', () => {
    expect(codes(inspectSkillMarkdown(GOOD + '\napi_key = "abcd1234efgh"\n'))).toContain('secret');
  });
});

describe('inspectSkillZip', () => {
  it('accepts a well-formed archive', () => {
    const zip = zipSync({ 'writing-release-notes/SKILL.md': enc(GOOD), 'writing-release-notes/scripts/run.py': enc('import requests\nrequests.get(URL)\n') });
    const r = inspectSkillZip(zip);
    expect(r.rootFolder).toBe('writing-release-notes');
    expect(r.findings.filter((f) => f.level === 'error')).toEqual([]);
    expect(r.hasScripts).toBe(true);
    expect(codes(r)).toEqual(expect.arrayContaining(['scripts', 'network']));
    expect(surfaceStatus(r)).toEqual({ 'claude-apps': 'ok', 'claude-api': 'warn', 'claude-code': 'ok' });
    expect(canRepackage(r)).toBe(false);
  });

  it('flags root layout, junk, case and folder name, then repackages them', () => {
    const zip = zipSync({ 'skill.md': enc(GOOD), '.DS_Store': enc('x'), 'ref/notes.md': enc('n') });
    const r = inspectSkillZip(zip);
    expect(codes(r)).toEqual(expect.arrayContaining(['no-root-folder', 'junk-file', 'skill-md-case']));
    expect(canRepackage(r)).toBe(true);
    const fixed = inspectSkillZip(repackage(r, zip));
    expect(Object.keys(unzipSync(repackage(r, zip))).sort()).toEqual(['writing-release-notes/SKILL.md', 'writing-release-notes/ref/notes.md']);
    expect(fixed.findings.filter((f) => f.level !== 'info')).toEqual([]);
  });

  it('rejects traversal paths, missing SKILL.md and non-zip data', () => {
    expect(codes(inspectSkillZip(zipSync({ '../evil.md': enc('x') })))).toContain('path-traversal');
    expect(codes(inspectSkillZip(zipSync({ 'a/README.md': enc('x') })))).toContain('skill-md-missing');
    expect(codes(inspectSkillZip(enc('not a zip')))).toContain('not-zip');
  });

  it('localizes every message with its parameters', () => {
    const r = inspectSkillMarkdown(`---\nname: ${'a'.repeat(70)}\ndescription: Use it.\n---\n`);
    const f = r.findings.find((x) => x.code === 'name-length')!;
    expect(findingMessage(f, 'en').text).toContain('70');
    expect(findingMessage(f, 'fr').text).toContain('70');
  });
});
