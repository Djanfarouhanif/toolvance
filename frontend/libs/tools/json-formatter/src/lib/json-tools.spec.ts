import { findUnsafeIntegers, formatJson, lineColumn, minifyJson, parseErrorLocation } from './json-tools';

describe('json-tools', () => {
  it('formats with 2, 4 spaces or tabs', () => {
    const src = '{"a":1,"b":[true,null]}';
    expect(formatJson(src, 2)).toMatchObject({ ok: true, output: '{\n  "a": 1,\n  "b": [\n    true,\n    null\n  ]\n}' });
    expect((formatJson(src, 4) as { output: string }).output).toContain('\n    "a": 1');
    expect((formatJson(src, 'tab') as { output: string }).output).toContain('\n\t"a": 1');
  });

  it('minifies and preserves values', () => {
    const src = '{\n  "text": "é \\" \\n ✓",\n  "n": -1.5e3,\n  "nested": {"x": []}\n}';
    const result = minifyJson(src);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.output).toBe('{"text":"é \\" \\n ✓","n":-1500,"nested":{"x":[]}}');
      expect(JSON.parse(result.output)).toEqual(JSON.parse(src));
    }
  });

  it('sorts keys recursively when asked', () => {
    const result = minifyJson('{"b":1,"a":{"d":1,"c":2}}', true);
    expect(result.ok && result.output).toBe('{"a":{"c":2,"d":1},"b":1}');
  });

  it('reports errors with a location', () => {
    const result = formatJson('{\n  "a": 1,\n}');
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.line).toBe(3);
      expect(result.error.column).toBeGreaterThan(0);
    }
    expect(formatJson('   ')).toMatchObject({ ok: false });
  });

  it('parses engine-specific messages', () => {
    const text = '{\n"a" 1}';
    expect(parseErrorLocation(text, "Unexpected number in JSON at position 5")).toMatchObject({ line: 2, column: 4 });
    expect(parseErrorLocation(text, 'JSON.parse: expected \':\' at line 2 column 5 of the JSON data')).toMatchObject({
      line: 2,
      column: 5,
      message: "expected ':' at line 2 column 5 of the JSON data",
    });
    expect(lineColumn('ab\ncd', 4)).toEqual({ line: 2, column: 2 });
  });

  it('detects integers JavaScript would round', () => {
    expect(findUnsafeIntegers('{"id": 12345678901234567890, "ok": 9007199254740991, "s": "99999999999999999999"}')).toEqual([
      '12345678901234567890',
    ]);
    expect(findUnsafeIntegers('[-9007199254740993, 1.5e300, 9007199254740992.5]')).toEqual(['-9007199254740993']);
  });

  it('strips a byte order mark', () => {
    expect(minifyJson('\uFEFF{"a":1}')).toMatchObject({ ok: true, output: '{"a":1}' });
  });
});
