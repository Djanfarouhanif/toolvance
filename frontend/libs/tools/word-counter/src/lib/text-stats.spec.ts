import { analyzeText, formatDuration, segmentWords } from './text-stats';

describe('text-stats', () => {
  it('returns zeros for empty text', () => {
    const s = analyzeText('');
    expect(s).toMatchObject({ words: 0, characters: 0, sentences: 0, paragraphs: 0, lines: 0 });
  });

  it('counts words with apostrophes, hyphens and accents as single words', () => {
    expect(segmentWords("L'été arrive : c'est l'heure d'un e-mail.", 'fr')).toEqual([
      "L'été",
      'arrive',
      "c'est",
      "l'heure",
      "d'un",
      'e-mail',
    ]);
    expect(segmentWords("Don't stop — it's 2026!", 'en')).toEqual(["Don't", 'stop', "it's", '2026']);
  });

  it('counts characters, sentences, paragraphs and lines', () => {
    const text = 'Hello world. How are you?\n\nSecond paragraph!';
    const s = analyzeText(text, 'en');
    expect(s.words).toBe(7);
    expect(s.characters).toBe(text.length);
    expect(s.charactersNoSpaces).toBe(text.replace(/\s/g, '').length);
    expect(s.sentences).toBe(3);
    expect(s.paragraphs).toBe(2);
    expect(s.lines).toBe(3);
  });

  it('counts emoji as one character and handles non-Latin scripts', () => {
    expect(analyzeText('😀').characters).toBe(1);
    expect(analyzeText('Привет мир').words).toBe(2);
  });

  it('computes reading and speaking times', () => {
    const text = Array(460).fill('word').join(' ');
    const s = analyzeText(text);
    expect(s.readingMinutes).toBeCloseTo(2);
    expect(s.speakingMinutes).toBeCloseTo(460 / 150);
  });

  it('ranks keywords ignoring stop words and short words', () => {
    const s = analyzeText('The cat and the dog. The cat sleeps. A cat!', 'en');
    expect(s.keywords[0]).toMatchObject({ word: 'cat', count: 3 });
    expect(s.keywords.map((k) => k.word)).not.toContain('the');
  });

  it('formats durations', () => {
    expect(formatDuration(0.5)).toBe('30 s');
    expect(formatDuration(3)).toBe('3 min');
    expect(formatDuration(3.5)).toBe('3 min 30 s');
    expect(formatDuration(65)).toBe('1 h 05 min');
  });
});
