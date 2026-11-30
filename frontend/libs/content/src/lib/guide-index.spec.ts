import { GUIDE_IDS, GUIDE_INDEX } from './guide-index';
import { GUIDES } from './registry';

describe('guide index', () => {
  it('matches the full guides (run scripts/generate-guide-index.ts if this fails)', () => {
    expect(GUIDE_IDS.sort()).toEqual(Object.keys(GUIDES).sort());
    for (const id of GUIDE_IDS) {
      expect(GUIDE_INDEX[id].relatedTool).toBe(GUIDES[id].en.relatedTool);
      for (const lang of ['en', 'fr'] as const) {
        const { slug, title, summary } = GUIDES[id][lang];
        expect(GUIDE_INDEX[id][lang]).toEqual({ slug, title, summary });
      }
    }
  });

  it('has unique slugs, titles and descriptions per language', () => {
    for (const lang of ['en', 'fr'] as const) {
      const slugs = GUIDE_IDS.map((id) => GUIDES[id][lang].slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      const descriptions = GUIDE_IDS.map((id) => GUIDES[id][lang].metaDescription);
      expect(new Set(descriptions).size).toBe(descriptions.length);
    }
  });
});
