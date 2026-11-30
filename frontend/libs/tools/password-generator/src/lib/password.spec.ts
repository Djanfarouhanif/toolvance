import {
  AMBIGUOUS,
  CHARSETS,
  PasswordOptions,
  entropyBits,
  generatePassword,
  randomInt,
  strengthOf,
} from './password';

const ALL: PasswordOptions = { length: 16, lower: true, upper: true, digits: true, symbols: true, excludeAmbiguous: false };

describe('password generator', () => {
  it('never uses Math.random', () => {
    const spy = vi.spyOn(Math, 'random');
    generatePassword(ALL);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it('respects length bounds', () => {
    expect(generatePassword({ ...ALL, length: 32 })).toHaveLength(32);
    expect(generatePassword({ ...ALL, length: 1 })).toHaveLength(4);
    expect(generatePassword({ ...ALL, length: 500 })).toHaveLength(128);
  });

  it('contains at least one character from each selected set', () => {
    for (let i = 0; i < 200; i++) {
      const pwd = generatePassword({ ...ALL, length: 4 });
      for (const set of Object.values(CHARSETS)) expect([...pwd].some((c) => set.includes(c))).toBe(true);
    }
  });

  it('uses only selected sets and excludes ambiguous characters', () => {
    const pwd = generatePassword({ ...ALL, symbols: false, length: 128, excludeAmbiguous: true });
    expect(pwd).toMatch(/^[A-Za-z0-9]+$/);
    for (const c of AMBIGUOUS) expect(pwd).not.toContain(c);
  });

  it('throws when no set is selected', () => {
    expect(() =>
      generatePassword({ ...ALL, lower: false, upper: false, digits: false, symbols: false }),
    ).toThrow();
  });

  it('rejects biased values (rejection sampling)', () => {
    // max=3: limit = floor(2^32/3)*3 = 4294967295; 4294967295 must be rejected.
    const values = [4294967295, 7];
    const random = (a: Uint32Array<ArrayBuffer>) => {
      a[0] = values.shift()!;
      return a;
    };
    expect(randomInt(3, random)).toBe(7 % 3);
  });

  it('is roughly uniform', () => {
    const counts = [0, 0, 0, 0, 0];
    for (let i = 0; i < 50_000; i++) counts[randomInt(5)]++;
    for (const c of counts) expect(Math.abs(c - 10_000)).toBeLessThan(600);
  });

  it('computes entropy and strength', () => {
    const bits = entropyBits(ALL); // 16 * log2(26+26+10+27=89)
    expect(bits).toBeCloseTo(16 * Math.log2(89));
    expect(strengthOf(bits)).toBe('very-strong');
    expect(strengthOf(20)).toBe('very-weak');
    expect(strengthOf(30)).toBe('weak');
    expect(strengthOf(50)).toBe('reasonable');
    expect(strengthOf(80)).toBe('strong');
  });
});
