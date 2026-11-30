/**
 * Cryptographically secure password generation.
 * - Uses crypto.getRandomValues only (never Math.random).
 * - Rejection sampling avoids modulo bias.
 * - Guarantees one character of every selected set, then Fisher–Yates shuffles.
 * Passwords never leave this module: no network, no storage.
 */

export const CHARSETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.<>?/~',
} as const;

export type CharsetKey = keyof typeof CHARSETS;

/** Characters easily confused with each other in many fonts. */
export const AMBIGUOUS = 'Il1O0o|`\'"';

export interface PasswordOptions {
  length: number;
  lower: boolean;
  upper: boolean;
  digits: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

export const MIN_LENGTH = 4;
export const MAX_LENGTH = 128;
export const MAX_COUNT = 20;

export type RandomSource = (array: Uint32Array<ArrayBuffer>) => Uint32Array<ArrayBuffer>;

const defaultRandom: RandomSource = (array) => globalThis.crypto.getRandomValues(array);

/** Uniform integer in [0, max) using rejection sampling. */
export function randomInt(max: number, random: RandomSource = defaultRandom): number {
  if (!Number.isInteger(max) || max <= 0 || max > 2 ** 32) throw new RangeError('max out of range');
  const limit = Math.floor(2 ** 32 / max) * max; // largest multiple of max below 2^32
  const buf = new Uint32Array(1);
  for (;;) {
    random(buf);
    if (buf[0] < limit) return buf[0] % max;
  }
}

export function activeSets(options: PasswordOptions): string[] {
  const keys = (Object.keys(CHARSETS) as CharsetKey[]).filter((k) => options[k]);
  return keys
    .map((k) => (options.excludeAmbiguous ? [...CHARSETS[k]].filter((c) => !AMBIGUOUS.includes(c)).join('') : CHARSETS[k]))
    .filter((set) => set.length > 0);
}

export function poolSize(options: PasswordOptions): number {
  return activeSets(options).reduce((n, set) => n + set.length, 0);
}

export function generatePassword(options: PasswordOptions, random: RandomSource = defaultRandom): string {
  const sets = activeSets(options);
  if (!sets.length) throw new Error('Select at least one character set.');
  const length = Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, Math.floor(options.length)));
  const pool = sets.join('');

  const chars: string[] = sets.map((set) => set[randomInt(set.length, random)]);
  while (chars.length < length) chars.push(pool[randomInt(pool.length, random)]);

  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1, random);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

export type Strength = 'very-weak' | 'weak' | 'reasonable' | 'strong' | 'very-strong';

/** Entropy in bits = length × log2(pool size). */
export function entropyBits(options: PasswordOptions): number {
  const pool = poolSize(options);
  return pool > 1 ? options.length * Math.log2(pool) : 0;
}

export function strengthOf(bits: number): Strength {
  if (bits < 28) return 'very-weak';
  if (bits < 36) return 'weak';
  if (bits < 60) return 'reasonable';
  if (bits < 100) return 'strong';
  return 'very-strong';
}
