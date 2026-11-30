export type Indent = 2 | 4 | 'tab';

export interface JsonError {
  message: string;
  /** 1-based, when the engine reports a location. */
  line?: number;
  column?: number;
  position?: number;
}

export type JsonResult =
  | { ok: true; output: string; unsafeIntegers: string[] }
  | { ok: false; error: JsonError };

/** Converts a 0-based offset into 1-based line / column. */
export function lineColumn(text: string, position: number): { line: number; column: number } {
  const before = text.slice(0, position);
  const line = before.split('\n').length;
  const column = position - before.lastIndexOf('\n');
  return { line, column };
}

/** Extracts a location from V8, SpiderMonkey or JavaScriptCore error messages. */
export function parseErrorLocation(text: string, message: string): JsonError {
  const clean = message.replace(/^JSON\.parse:\s*/, '');
  const lc = /line (\d+) column (\d+)/i.exec(message);
  if (lc) {
    const line = Number(lc[1]);
    const column = Number(lc[2]);
    return { message: clean, line, column };
  }
  const pos = /position (\d+)/i.exec(message);
  if (pos) {
    const position = Number(pos[1]);
    return { message: clean, position, ...lineColumn(text, position) };
  }
  if (/end of (JSON )?input|unexpected EOF/i.test(message)) {
    return { message: clean, position: text.length, ...lineColumn(text, text.length) };
  }
  return { message: clean };
}

/**
 * Finds integer literals outside strings that JavaScript cannot represent exactly
 * (|n| > Number.MAX_SAFE_INTEGER). JSON.parse would silently round them.
 */
export function findUnsafeIntegers(text: string, limit = 5): string[] {
  const found: string[] = [];
  let i = 0;
  while (i < text.length && found.length < limit) {
    const ch = text[i];
    if (ch === '"') {
      i++;
      while (i < text.length && text[i] !== '"') i += text[i] === '\\' ? 2 : 1;
      i++;
      continue;
    }
    if (ch === '-' || (ch >= '0' && ch <= '9')) {
      const match = /^-?\d+(\.\d+)?([eE][+-]?\d+)?/.exec(text.slice(i, i + 400));
      if (match) {
        const literal = match[0];
        if (!match[1] && !match[2]) {
          const digits = literal.replace('-', '');
          if (digits.length > 15 && BigInt(digits) > BigInt(Number.MAX_SAFE_INTEGER)) found.push(literal);
        }
        i += literal.length;
        continue;
      }
    }
    i++;
  }
  return found;
}

export function sortKeysDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeysDeep);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value as Record<string, unknown>)
        .sort()
        .map((k) => [k, sortKeysDeep((value as Record<string, unknown>)[k])]),
    );
  }
  return value;
}

function run(text: string, space: string | number | undefined, sortKeys: boolean): JsonResult {
  const source = text.replace(/^\uFEFF/, ''); // strip a UTF-8 byte order mark
  if (!source.trim()) return { ok: false, error: { message: 'Empty input' } };
  let parsed: unknown;
  try {
    parsed = JSON.parse(source);
  } catch (e) {
    return { ok: false, error: parseErrorLocation(source, (e as Error).message) };
  }
  const output = JSON.stringify(sortKeys ? sortKeysDeep(parsed) : parsed, null, space);
  return { ok: true, output, unsafeIntegers: findUnsafeIntegers(source) };
}

export function formatJson(text: string, indent: Indent = 2, sortKeys = false): JsonResult {
  return run(text, indent === 'tab' ? '\t' : indent, sortKeys);
}

export function minifyJson(text: string, sortKeys = false): JsonResult {
  return run(text, undefined, sortKeys);
}
