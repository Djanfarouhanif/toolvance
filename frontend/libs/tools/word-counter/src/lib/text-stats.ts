export interface Keyword {
  word: string;
  count: number;
  /** Share of all counted words, 0-100. */
  percent: number;
}

export interface TextStats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  /** Minutes, unrounded. */
  readingMinutes: number;
  speakingMinutes: number;
  keywords: Keyword[];
}

export const READING_WPM = 230;
export const SPEAKING_WPM = 150;

const STOP_WORDS = new Set(
  (
    // English
    'the and for are but not you all any can had her was one our out his has him how its may new now old see two ' +
    'way who did get let say she too use that with have this will your from they know want been good much some ' +
    'time very when come here just like long make many more only over such take than them well were what into ' +
    'there their which would about could other these those then also because should where while being does ' +
    // French
    'les des une est pas que qui dans par pour sur avec plus son ses aux mais ont été elle ils nous vous leur ' +
    'cette ces sans sous comme tout tous très bien aussi être avoir fait faire peut entre dont donc car était ' +
    'sont même encore ici où quand alors après avant leurs notre votre nos vos lui elles moi toi'
  ).split(' '),
);

const WORD_LIKE = /[\p{L}\p{N}]/u;
const FALLBACK_WORD = /[\p{L}\p{N}]+(?:['’\-.][\p{L}\p{N}]+)*/gu;

/** Unicode-aware word list (Intl.Segmenter when available, regex fallback). */
export function segmentWords(text: string, locale = 'en'): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(locale, { granularity: 'word' });
    const words: string[] = [];
    let pending = '';
    let joiner = false;
    for (const seg of segmenter.segment(text)) {
      if (seg.isWordLike) {
        // Re-join "l'été" / "don't" / "e-mail" which some engines split around the apostrophe or hyphen.
        if (joiner && pending) pending += seg.segment;
        else {
          if (pending) words.push(pending);
          pending = seg.segment;
        }
        joiner = false;
      } else if (pending && /^['’-]$/.test(seg.segment)) {
        pending += seg.segment;
        joiner = true;
      } else {
        if (pending) words.push(joiner ? pending.slice(0, -1) : pending);
        pending = '';
        joiner = false;
      }
    }
    if (pending) words.push(joiner ? pending.slice(0, -1) : pending);
    return words.filter((w) => WORD_LIKE.test(w));
  }
  return text.match(FALLBACK_WORD) ?? [];
}

function countSentences(text: string, locale: string): number {
  if (!text.trim()) return 0;
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(locale, { granularity: 'sentence' });
    let n = 0;
    for (const seg of segmenter.segment(text)) if (WORD_LIKE.test(seg.segment)) n++;
    return n;
  }
  return text.split(/[.!?…]+(?:\s+|$)/u).filter((s) => WORD_LIKE.test(s)).length;
}

export function analyzeText(text: string, locale = 'en', topN = 10): TextStats {
  const words = segmentWords(text, locale);
  const chars = Array.from(text); // counts astral characters (emoji) once
  const charactersNoSpaces = chars.filter((c) => !/\s/u.test(c)).length;
  const trimmed = text.trim();

  const freq = new Map<string, number>();
  for (const raw of words) {
    const word = raw.toLocaleLowerCase(locale).replace(/^\p{L}['’]/u, ''); // l'été -> été
    if (Array.from(word).length < 3 || /^\p{N}+$/u.test(word) || STOP_WORDS.has(word)) continue;
    freq.set(word, (freq.get(word) ?? 0) + 1);
  }
  const keywords = [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], locale))
    .slice(0, topN)
    .map(([word, count]) => ({ word, count, percent: words.length ? (count / words.length) * 100 : 0 }));

  return {
    words: words.length,
    characters: chars.length,
    charactersNoSpaces,
    sentences: countSentences(text, locale),
    paragraphs: trimmed ? trimmed.split(/\n\s*\n/u).filter((p) => p.trim()).length : 0,
    lines: text ? text.split(/\r\n|\r|\n/u).length : 0,
    readingMinutes: words.length / READING_WPM,
    speakingMinutes: words.length / SPEAKING_WPM,
    keywords,
  };
}

/** "45 s", "3 min 20 s", "1 h 05 min". */
export function formatDuration(minutes: number): string {
  const totalSeconds = Math.round(minutes * 60);
  if (totalSeconds < 60) return `${totalSeconds} s`;
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h) return `${h} h ${String(m).padStart(2, '0')} min`;
  return s ? `${m} min ${s} s` : `${m} min`;
}
