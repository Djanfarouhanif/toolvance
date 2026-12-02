"""Inspection of a Claude Agent Skill archive (.zip) before it is published.

The public validator tool runs a TypeScript port of these rules in the browser:
frontend/libs/tools/skill-validator/src/lib/skill-check.ts. Change both together.

Rules follow Anthropic's documentation (checked 2026-12-01):
- Agent Skills overview / best practices:
  https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
  https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
- Skills API (upload layout, 30 MB uncompressed limit):
  https://platform.claude.com/docs/en/build-with-claude/skills-guide
- Open specification: https://agentskills.io/specification
- Claude Code skills (extra frontmatter keys): https://code.claude.com/docs/en/skills
- Claude apps upload (folder at the zip root, 200-char description):
  https://support.claude.com/en/articles/12512198-how-to-create-custom-skills

The archive is only read (never extracted to disk): every entry is checked for path
traversal, links, encryption and decompression bombs.
"""

from __future__ import annotations

import hashlib
import posixpath
import re
import stat
import zipfile
from dataclasses import dataclass, field

import yaml

MAX_ARCHIVE_BYTES = 10 * 1024 * 1024  # what we accept for download hosting
MAX_UNCOMPRESSED_BYTES = 30 * 1024 * 1024  # Skills API hard limit
MAX_FILES = 500
MAX_RATIO = 100  # per-entry compression ratio above which an entry looks like a zip bomb

NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
XML_TAG_RE = re.compile(r"<[^>]+>")
RESERVED_WORDS = ("anthropic", "claude")

# Keys accepted by claude.ai / the Skills API / the open spec.
PORTABLE_KEYS = {"name", "description", "license", "compatibility", "metadata", "allowed-tools"}
# Keys only understood by Claude Code (uploads to claude.ai / the API reject them).
CLAUDE_CODE_KEYS = {
    "when_to_use", "argument-hint", "arguments", "disable-model-invocation", "user-invocable",
    "disallowed-tools", "model", "effort", "context", "agent", "background", "hooks", "paths", "shell",
}
JUNK_RE = re.compile(r"(^|/)(__MACOSX/|\.DS_Store$|Thumbs\.db$|\.git/)")
SCRIPT_EXT = (".py", ".sh", ".bash", ".js", ".mjs", ".ts", ".ps1", ".bat", ".cmd", ".rb", ".pl", ".php", ".exe")
NETWORK_RE = re.compile(r"https?://|\brequests\.|\burllib\b|\bcurl\b|\bwget\b|\bfetch\(|\bhttpx\b|\bsocket\b")
SECRET_RE = re.compile(
    r"sk-ant-[A-Za-z0-9_-]{10,}|\bsk-[A-Za-z0-9]{20,}|\bAKIA[0-9A-Z]{16}\b|\bghp_[A-Za-z0-9]{30,}|"
    r"-----BEGIN [A-Z ]*PRIVATE KEY-----|(?i:\b(api[_-]?key|secret|password)\s*[:=]\s*['\"][^'\"\s]{8,}['\"])"
)


@dataclass
class Finding:
    level: str  # "error" | "warning" | "info"
    code: str
    message: str

    def as_dict(self) -> dict:
        return {"level": self.level, "code": self.code, "message": self.message}


@dataclass
class SkillInspection:
    name: str = ""
    description: str = ""
    frontmatter: dict = field(default_factory=dict)
    skill_md: str = ""
    body: str = ""
    root_folder: str = ""
    files: list[dict] = field(default_factory=list)
    archive_size: int = 0
    uncompressed_size: int = 0
    sha256: str = ""
    has_scripts: bool = False
    network_access: bool = False
    findings: list[Finding] = field(default_factory=list)

    @property
    def errors(self) -> list[Finding]:
        return [f for f in self.findings if f.level == "error"]

    @property
    def warnings(self) -> list[Finding]:
        return [f for f in self.findings if f.level != "error"]

    @property
    def ok(self) -> bool:
        return not self.errors

    def add(self, level: str, code: str, message: str) -> None:
        self.findings.append(Finding(level, code, message))


def _is_symlink(info: zipfile.ZipInfo) -> bool:
    return stat.S_ISLNK(info.external_attr >> 16)


def split_frontmatter(text: str) -> tuple[str | None, str]:
    """Return (yaml_text, body). The opening '---' must be the first line."""
    text = text.lstrip("\ufeff")
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return None, text
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            return "\n".join(lines[1:i]), "\n".join(lines[i + 1 :]).lstrip("\n")
    return None, text


def check_frontmatter(report: SkillInspection, data: dict) -> None:
    name = data.get("name")
    description = data.get("description")

    if not isinstance(name, str) or not name.strip():
        report.add("error", "name-missing", "Frontmatter field `name` is required.")
    else:
        report.name = name.strip()
        if len(report.name) > 64:
            report.add("error", "name-length", f"`name` is {len(report.name)} characters (max 64).")
        if not NAME_RE.match(report.name):
            report.add("error", "name-format",
                       "`name` must use lowercase letters, numbers and single hyphens only (e.g. `processing-pdfs`).")
        for word in RESERVED_WORDS:
            if word in report.name:
                report.add("error", "name-reserved", f"`name` must not contain the reserved word “{word}”.")
        if report.root_folder and report.root_folder != report.name:
            report.add("warning", "name-folder",
                       f"The folder `{report.root_folder}` should be named like the skill (`{report.name}`).")

    if not isinstance(description, str) or not description.strip():
        report.add("error", "description-missing", "Frontmatter field `description` is required and cannot be empty.")
    else:
        report.description = " ".join(description.split())
        if len(description) > 1024:
            report.add("error", "description-length", f"`description` is {len(description)} characters (max 1024).")
        elif len(description) > 200:
            report.add("warning", "description-apps",
                       f"`description` is {len(description)} characters: the Claude apps help center asks for 200 max "
                       "(the API accepts 1024).")
        if XML_TAG_RE.search(description):
            report.add("error", "description-xml", "`description` must not contain XML/HTML tags.")
        if re.match(r"^(i|you)\b", report.description, re.IGNORECASE):
            report.add("warning", "description-person",
                       "Write the description in the third person (“Extracts…”, not “I can…” / “You can…”).")
        if not re.search(r"\b(use|used|when)\b", report.description, re.IGNORECASE):
            report.add("info", "description-trigger",
                       "Say when Claude should use the skill (e.g. “Use when the user asks for…”).")

    if "compatibility" in data and (not isinstance(data["compatibility"], str) or not 1 <= len(data["compatibility"]) <= 500):
        report.add("error", "compatibility", "`compatibility` must be a string of 1 to 500 characters.")
    if "metadata" in data and (
        not isinstance(data["metadata"], dict)
        or not all(isinstance(k, str) and isinstance(v, str) for k, v in data["metadata"].items())
    ):
        report.add("error", "metadata", "`metadata` must map strings to strings.")

    extra = set(data) - PORTABLE_KEYS
    code_only = sorted(extra & CLAUDE_CODE_KEYS)
    unknown = sorted(extra - CLAUDE_CODE_KEYS)
    if code_only:
        report.add("warning", "claude-code-keys",
                   f"Claude Code-only keys ({', '.join(code_only)}): claude.ai and the API reject them on upload.")
    if unknown:
        report.add("error", "unknown-keys", f"Unknown frontmatter keys: {', '.join(unknown)}.")


def inspect_skill_archive(fileobj) -> SkillInspection:
    report = SkillInspection()
    fileobj.seek(0)
    raw = fileobj.read(MAX_ARCHIVE_BYTES + 1)
    report.archive_size = len(raw)
    report.sha256 = hashlib.sha256(raw).hexdigest()
    fileobj.seek(0)

    if report.archive_size > MAX_ARCHIVE_BYTES:
        report.add("error", "archive-size", "The archive is larger than 10 MB.")
        return report
    try:
        archive = zipfile.ZipFile(fileobj)
    except zipfile.BadZipFile:
        report.add("error", "not-zip", "This file is not a valid .zip archive.")
        return report

    with archive:
        infos = [i for i in archive.infolist() if not i.is_dir()]
        if len(infos) > MAX_FILES:
            report.add("error", "too-many-files", f"{len(infos)} files (max {MAX_FILES}).")
            return report

        for info in infos:
            path = info.filename
            if "\\" in path:
                report.add("error", "backslash", f"`{path}`: use forward slashes in paths.")
            norm = posixpath.normpath(path)
            if path.startswith("/") or norm.startswith("..") or re.match(r"^[A-Za-z]:", path):
                report.add("error", "path-traversal", f"`{path}` points outside the skill folder.")
            if _is_symlink(info):
                report.add("error", "symlink", f"`{path}` is a symbolic link.")
            if info.flag_bits & 0x1:
                report.add("error", "encrypted", f"`{path}` is encrypted.")
            if info.compress_size and info.file_size / info.compress_size > MAX_RATIO and info.file_size > 1_000_000:
                report.add("error", "zip-bomb", f"`{path}` has a suspicious compression ratio.")
            if JUNK_RE.search(path):
                report.add("warning", "junk-file", f"`{path}` is a system file and should be removed.")
                continue
            report.uncompressed_size += info.file_size
            report.files.append({"path": path, "size": info.file_size})
            if path.lower().endswith(SCRIPT_EXT):
                report.has_scripts = True

        if report.uncompressed_size > MAX_UNCOMPRESSED_BYTES:
            report.add("error", "uncompressed-size", "Uncompressed content exceeds 30 MB (Skills API limit).")
        if report.errors:
            return report

        # Locate SKILL.md: at the root, or at the top of a single enclosing folder.
        paths = [f["path"] for f in report.files]
        top_levels = {p.split("/", 1)[0] for p in paths}
        candidates = [p for p in paths if p.lower() in ("skill.md",)]
        if not candidates and len(top_levels) == 1:
            folder = next(iter(top_levels))
            candidates = [p for p in paths if p.lower() == f"{folder.lower()}/skill.md"]
            report.root_folder = folder if candidates else ""
        if not candidates:
            report.add("error", "skill-md-missing",
                       "No SKILL.md found at the root of the archive or of its single top-level folder.")
            return report
        skill_path = candidates[0]
        if not report.root_folder:
            report.add("warning", "no-root-folder",
                       "SKILL.md is at the archive root: Claude apps expect the skill folder at the root of the .zip.")
        if posixpath.basename(skill_path) != "SKILL.md":
            report.add("warning", "skill-md-case", f"Rename `{skill_path}` to `SKILL.md` (uppercase).")

        try:
            report.skill_md = archive.read(skill_path).decode("utf-8")
        except UnicodeDecodeError:
            report.add("error", "skill-md-encoding", "SKILL.md must be UTF-8 text.")
            return report

        # Scan scripts for network use and hard-coded secrets (only text files, first 1 MB each).
        for info in infos:
            if info.file_size > 1_000_000 or JUNK_RE.search(info.filename):
                continue
            try:
                content = archive.read(info.filename).decode("utf-8")
            except UnicodeDecodeError:
                continue
            if info.filename.lower().endswith(SCRIPT_EXT) and NETWORK_RE.search(content):
                report.network_access = True
            if SECRET_RE.search(content):
                report.add("error", "secret", f"`{info.filename}` seems to contain a credential (API key, password).")

    yaml_text, body = split_frontmatter(report.skill_md)
    report.body = body
    if yaml_text is None:
        report.add("error", "frontmatter-missing", "SKILL.md must start with YAML frontmatter between `---` lines.")
        return report
    try:
        data = yaml.safe_load(yaml_text) or {}
    except yaml.YAMLError as exc:
        report.add("error", "frontmatter-yaml", f"Invalid YAML frontmatter: {exc}")
        return report
    if not isinstance(data, dict):
        report.add("error", "frontmatter-type", "The frontmatter must be a set of `key: value` fields.")
        return report
    report.frontmatter = {k: v for k, v in data.items() if isinstance(k, str)}
    check_frontmatter(report, report.frontmatter)

    lines = body.count("\n") + 1
    if lines > 500:
        report.add("warning", "body-length", f"SKILL.md body is {lines} lines; keep it under 500 and move details to reference files.")
    if report.has_scripts:
        report.add("info", "scripts", "Contains executable scripts: review them before installing.")
    if report.network_access:
        report.add("info", "network", "Scripts may access the network; this fails on the Claude API, where skills have no network access.")
    return report
