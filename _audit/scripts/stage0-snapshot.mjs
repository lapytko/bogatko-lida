// Stage 0: capture API snapshots exactly as frontend api.js requests them.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUDIT = path.resolve(__dirname, '..');
const OUT = path.join(AUDIT, 'baseline', 'api');
fs.mkdirSync(OUT, { recursive: true });

const BASE = 'http://127.0.0.1:1399/api';

const endpoints = [
  ['homepage', '/homepage?populate=*'],
  ['site-setting', '/site-setting?populate=*'],
  ['services', '/services?filters[isActive][$eq]=true&sort=sortOrder:asc&populate[image]=*&pagination[pageSize]=50'],
  ['portfolio-works', '/portfolio-works?filters[isActive][$eq]=true&sort=sortOrder:asc&populate[beforeImage]=*&populate[afterImage]=*&pagination[pageSize]=50'],
  ['gallery-images', '/gallery-images?filters[isActive][$eq]=true&sort=sortOrder:asc&populate[image]=*&pagination[pageSize]=50'],
  ['reviews', '/reviews?filters[isActive][$eq]=true&sort=sortOrder:asc,reviewDate:desc&pagination[pageSize]=50'],
  ['training-courses', '/training-courses?filters[isActive][$eq]=true&sort=sortOrder:asc&populate[image]=*&populate[program]=*&pagination[pageSize]=50'],
  ['faqs', '/faqs?filters[isActive][$eq]=true&sort=sortOrder:asc&pagination[pageSize]=50'],
];

const results = [];
for (const [name, qs] of endpoints) {
  const url = BASE + qs;
  try {
    const res = await fetch(url);
    const text = await res.text();
    let body;
    try { body = JSON.parse(text); } catch { body = text; }
    const out = { name, url, status: res.status, body };
    fs.writeFileSync(path.join(OUT, `${name}.json`), JSON.stringify(out, null, 2));
    const count = body?.data ? (Array.isArray(body.data) ? body.data.length : 1) : 0;
    results.push({ name, status: res.status, count });
  } catch (e) {
    results.push({ name, error: String(e) });
  }
}
console.log(JSON.stringify(results, null, 2));