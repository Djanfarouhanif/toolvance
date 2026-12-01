import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Lang } from '@toolvance/content';
import { ALL_PAGES, DEFAULT_ENV, LANGS, blogPostUrl, pageUrl, skillUrl } from '@toolvance/core';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');
const ORIGIN = process.env['PUBLIC_ORIGIN'] || DEFAULT_ENV.origin;
const LAST_MOD = process.env['SITEMAP_LASTMOD'] || new Date().toISOString().slice(0, 10);

const app = express();
app.disable('x-powered-by');
const angularApp = new AngularNodeAppEngine();

/** Baseline security headers (the Content-Security-Policy is set by Nginx). */
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

interface SitemapEntry {
  loc: string;
  lastmod: string;
  alternates: Partial<Record<Lang, string>>;
}

interface ContentSitemap {
  posts: { language: Lang; slug: string; updated_at: string; alternates: Partial<Record<Lang, string>> }[];
  skills: { slug: string; updated_at: string }[];
}

const INTERNAL_API = process.env['INTERNAL_API_BASE'] || 'http://127.0.0.1:8000/api/v1';
let contentCache: { at: number; data: ContentSitemap } | null = null;

/** Blog posts and skills from the API (5 min cache; the static pages still render if the API is down). */
async function contentSitemap(): Promise<ContentSitemap> {
  if (contentCache && Date.now() - contentCache.at < 5 * 60_000) return contentCache.data;
  try {
    const res = await fetch(`${INTERNAL_API}/content/sitemap/`, {
      headers: { 'X-Forwarded-Proto': 'https' },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    contentCache = { at: Date.now(), data: (await res.json()) as ContentSitemap };
  } catch (error) {
    console.error('sitemap: content API unavailable', error);
    if (!contentCache) return { posts: [], skills: [] };
  }
  return contentCache!.data;
}

function urlXml(entry: SitemapEntry): string {
  const langs = LANGS.filter((l) => entry.alternates[l]);
  const lines = ['  <url>', `    <loc>${ORIGIN}${entry.loc}</loc>`, `    <lastmod>${entry.lastmod}</lastmod>`];
  if (langs.length > 1) {
    for (const l of langs) lines.push(`    <xhtml:link rel="alternate" hreflang="${l}" href="${ORIGIN}${entry.alternates[l]}"/>`);
    lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${entry.alternates.en ?? entry.loc}"/>`);
  }
  lines.push('  </url>');
  return lines.join('\n');
}

/** XML sitemap with hreflang alternates: static pages, blog posts and skills. */
app.get('/sitemap.xml', async (_req, res) => {
  const entries: SitemapEntry[] = ALL_PAGES.flatMap((page) =>
    LANGS.map((lang) => ({
      loc: pageUrl(page, lang),
      lastmod: LAST_MOD,
      alternates: Object.fromEntries(LANGS.map((l) => [l, pageUrl(page, l)])),
    })),
  );
  const content = await contentSitemap();
  for (const post of content.posts) {
    const alternates = Object.fromEntries(
      Object.entries(post.alternates).map(([l, slug]) => [l, blogPostUrl(l as Lang, slug as string)]),
    );
    entries.push({ loc: blogPostUrl(post.language, post.slug), lastmod: post.updated_at, alternates });
  }
  for (const skill of content.skills) {
    const alternates = Object.fromEntries(LANGS.map((l) => [l, skillUrl(l, skill.slug)]));
    for (const lang of LANGS) entries.push({ loc: skillUrl(lang, skill.slug), lastmod: skill.updated_at, alternates });
  }
  res
    .type('application/xml')
    .setHeader('Cache-Control', 'public, max-age=900')
    .send(
      `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.map(urlXml).join('\n')}
</urlset>
`,
    );
});

/** robots.txt: everything public is crawlable (including the AdSense crawler). */
app.get('/robots.txt', (_req, res) => {
  res
    .type('text/plain')
    .send(['User-agent: *', 'Allow: /', 'Disallow: /api/', '', `Sitemap: ${ORIGIN}/sitemap.xml`, ''].join('\n'));
});

/** ads.txt is generated from env once the AdSense publisher id is known. */
app.get('/ads.txt', (_req, res) => {
  const pub = (process.env['ADSENSE_PUBLISHER_ID'] || '').replace(/^ca-/, '');
  if (!/^pub-\d{10,20}$/.test(pub)) {
    res.status(404).type('text/plain').send('');
    return;
  }
  res.type('text/plain').send(`google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`);
});

/** Static files: hashed bundles cached for a year, HTML revalidated. */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
    setHeaders: (res, path) => {
      if (path.endsWith('.html')) res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    },
  }),
);

app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  const server = app.listen(port, async (error?: Error) => {
    if (error) throw error;
    console.log(`Toolvance SSR server listening on http://localhost:${port}`);
    if (process.env['NX_READY_SIGNAL_SOCKET']) {
      try {
        const load = new Function('s', 'return import(s)') as (
          s: string,
        ) => Promise<{ emitReadySignal(server: unknown): boolean }>;
        (await load('@nx/js/ready-signal')).emitReadySignal(server);
      } catch {
        // @nx/js isn't installed
      }
    }
  });
}

export const reqHandler = createNodeRequestHandler(app);
