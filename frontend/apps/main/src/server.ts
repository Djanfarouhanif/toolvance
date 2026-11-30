import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_PAGES, DEFAULT_ENV, LANGS, pageUrl } from '@toolvance/core';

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

/** XML sitemap with hreflang alternates for every page in every language. */
app.get('/sitemap.xml', (_req, res) => {
  const urls = ALL_PAGES.flatMap((page) =>
    LANGS.map((lang) => {
      const alternates = LANGS.map(
        (alt) => `    <xhtml:link rel="alternate" hreflang="${alt}" href="${ORIGIN}${pageUrl(page, alt)}"/>`,
      ).join('\n');
      return [
        '  <url>',
        `    <loc>${ORIGIN}${pageUrl(page, lang)}</loc>`,
        `    <lastmod>${LAST_MOD}</lastmod>`,
        alternates,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${pageUrl(page, 'en')}"/>`,
        '  </url>',
      ].join('\n');
    }),
  );
  res
    .type('application/xml')
    .setHeader('Cache-Control', 'public, max-age=3600')
    .send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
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
