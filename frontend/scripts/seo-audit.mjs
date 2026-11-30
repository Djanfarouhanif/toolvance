#!/usr/bin/env node
/**
 * SEO audit of every page listed in the sitemap, reading the raw HTML
 * (what Googlebot receives before running any JavaScript).
 *
 *   node scripts/seo-audit.mjs                       # https://toolvance.tech
 *   node scripts/seo-audit.mjs http://localhost:4000 # local SSR build
 *
 * Exit code 1 if any page has an error (CI friendly).
 */
const origin = (process.argv[2] || 'https://toolvance.tech').replace(/\/$/, '');
const UA = 'Mozilla/5.0 (compatible; ToolvanceSEOAudit/1.0)';

const get = async (url) => {
  const res = await fetch(url, { headers: { 'user-agent': UA }, redirect: 'manual' });
  return { status: res.status, location: res.headers.get('location'), headers: res.headers, text: await res.text() };
};
const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (tag, name) => decode((new RegExp(`${name}="([^"]*)"`, 'i').exec(tag) || [])[1] || '');
const tags = (html, re) => html.match(re) || [];

// --- Site-level checks -------------------------------------------------------------
const robots = await get(`${origin}/robots.txt`);
const sitemap = await get(`${origin}/sitemap.xml`);
const locs = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const root = await get(`${origin}/`);
const notFound = await get(`${origin}/this-page-does-not-exist`);

console.log(`\nSEO audit — ${origin}\n`);
console.log(`robots.txt     ${robots.status}  ${/Sitemap:/i.test(robots.text) ? 'declares the sitemap' : 'NO sitemap line'}  ${/Disallow:\s*\/\s*$/m.test(robots.text) ? '!! blocks the whole site' : ''}`);
console.log(`sitemap.xml    ${sitemap.status}  ${locs.length} URLs`);
console.log(`/              ${root.status} -> ${root.location}`);
console.log(`unknown page   ${notFound.status} ${notFound.status === 404 ? '(real 404, good)' : '!! should be 404'}\n`);

// --- Page-level checks ---------------------------------------------------------------
const seen = { title: new Map(), description: new Map() };
const rows = [];
let errors = 0;
let warnings = 0;

for (const url of locs) {
  const target = url.replace('https://toolvance.tech', origin);
  const { status, headers, text: html } = await get(target);
  const issues = [];
  const head = html.split('</head>')[0];
  const body = html.split(/<body[^>]*>/)[1] || '';

  const title = decode((/<title>([^<]*)<\/title>/.exec(head) || [])[1] || '');
  const description = attr(tags(head, /<meta name="description"[^>]*>/i)[0] || '', 'content');
  const canonical = attr(tags(head, /<link rel="canonical"[^>]*>/i)[0] || '', 'href');
  const hreflangs = tags(head, /<link rel="alternate" hreflang="[^"]*"[^>]*>/gi).map((t) => attr(t, 'hreflang'));
  const lang = (/<html[^>]*lang="([^"]+)"/.exec(html) || [])[1];
  const robotsMeta = attr(tags(head, /<meta name="robots"[^>]*>/i)[0] || '', 'content');
  const h1 = tags(body, /<h1[\s>]/gi).length;
  const jsonLd = tags(html, /application\/ld\+json/g).length;
  const imgsNoAlt = tags(body, /<img(?![^>]*\balt=)[^>]*>/gi).length;
  const text = body.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');
  const words = (text.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;

  if (status !== 200) issues.push(['E', `HTTP ${status}`]);
  if (!title) issues.push(['E', 'no <title>']);
  else if (title.length > 65) issues.push(['W', `title ${title.length} chars (>65)`]);
  if (!description) issues.push(['E', 'no meta description']);
  else if (description.length < 110 || description.length > 165) issues.push(['W', `description ${description.length} chars`]);
  if (canonical !== url) issues.push(['E', `canonical = ${canonical || 'missing'}`]);
  if (!hreflangs.includes('en') || !hreflangs.includes('fr') || !hreflangs.includes('x-default')) issues.push(['E', `hreflang = ${hreflangs.join(',') || 'missing'}`]);
  if (h1 !== 1) issues.push(['E', `${h1} <h1>`]);
  if (/noindex/i.test(robotsMeta) || /noindex/i.test(headers.get('x-robots-tag') || '')) issues.push(['E', 'noindex']);
  if (lang !== new URL(url).pathname.split('/')[1]) issues.push(['E', `<html lang="${lang}">`]);
  if (words < 300) issues.push(['W', `thin content: ${words} words`]);
  if (imgsNoAlt) issues.push(['W', `${imgsNoAlt} <img> without alt`]);
  for (const [k, v] of [['title', title], ['description', description]]) {
    if (seen[k].has(v)) issues.push(['E', `duplicate ${k} with ${seen[k].get(v)}`]);
    else seen[k].set(v, new URL(url).pathname);
  }

  errors += issues.filter((i) => i[0] === 'E').length;
  warnings += issues.filter((i) => i[0] === 'W').length;
  rows.push({ path: new URL(url).pathname, status, words, title: title.length, desc: description.length, jsonLd, issues });
}

const pad = (s, n) => String(s).padEnd(n);
console.log(pad('page', 52) + pad('http', 6) + pad('words', 7) + pad('title', 7) + pad('desc', 6) + pad('ld+json', 9) + 'result');
for (const r of rows) {
  const result = r.issues.length ? r.issues.map(([lvl, msg]) => `${lvl === 'E' ? '✗' : '!'} ${msg}`).join(' · ') : '✓';
  console.log(pad(r.path, 52) + pad(r.status, 6) + pad(r.words, 7) + pad(r.title, 7) + pad(r.desc, 6) + pad(r.jsonLd, 9) + result);
}
const avg = Math.round(rows.reduce((n, r) => n + r.words, 0) / (rows.length || 1));
console.log(`\n${rows.length} pages · ${avg} words on average · ${errors} error(s) · ${warnings} warning(s)\n`);
process.exit(errors ? 1 : 0);
