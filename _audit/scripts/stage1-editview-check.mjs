// Stage 1: verify Admin Edit View renders with data on the copy (port 1399).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(path.join(process.cwd(), 'package.json'));
const { chromium } = require('playwright');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUDIT = path.resolve(__dirname, '..');
const OUT = path.join(AUDIT, 'stage1', 'ui-after');
fs.mkdirSync(OUT, { recursive: true });

const cred = fs.readFileSync(path.join(AUDIT, 'work', '.admin-credentials'), 'utf8').trim();
const [email, password] = cred.split(/:(.+)/s);
const BASE = 'http://127.0.0.1:1399';

const targets = [
  ['homepage', '/admin/content-manager/single-types/api::homepage.homepage'],
  ['site-setting', '/admin/content-manager/single-types/api::site-setting.site-setting'],
  ['service-1', '/admin/content-manager/collection-types/api::service.service'],
];

const browser = await chromium.launch({ headless: true });
const results = [];
for (const [name, p] of targets) {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const errors = [];
  const failed = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('requestfailed', r => failed.push(`${r.url()} :: ${r.failure()?.errorText}`));
  page.on('response', r => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
  try {
    await page.goto(`${BASE}/admin/login`, { waitUntil: 'networkidle' });
    await page.fill('input[type="email"], input[name="email"]', email);
    await page.fill('input[type="password"], input[name="password"]', password);
    await page.click('button[type="submit"], button:has-text("Log in")');
    await page.waitForURL('**/admin/**', { timeout: 15000 }).catch(() => {});
    await page.goto(`${BASE}${p}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2500);
    const bodyText = await page.locator('body').innerText().catch(() => '');
    fs.writeFileSync(path.join(OUT, `${name}.txt`), bodyText);
    const hasData = /heroTitle|Брови|studioName|name|title/i.test(bodyText) && bodyText.length > 50;
    await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
    results.push({ name, hasData, bodyLen: bodyText.length, errors: errors.slice(0, 5), failed: failed.slice(0, 8), url: page.url() });
  } catch (e) {
    results.push({ name, error: String(e).slice(0, 200) });
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(AUDIT, 'stage1', 'ui-after.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));