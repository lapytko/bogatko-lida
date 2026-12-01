// Stage 5: verify render wiring against copy Strapi (1399). Frontend on 5173.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(path.join(process.cwd(), 'package.json'));
const { chromium } = require('playwright');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUDIT = path.resolve(__dirname, '..');
const OUT = path.join(AUDIT, 'stage5');
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  args: ['--disable-web-security', '--disable-features=PrivateNetworkAccessSendPreflights,PrivateNetworkAccessRespectPreflightResults'],
});
const page = await browser.newPage();
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));

// Rewrite api-base-url meta to the copy server before scripts run.
await page.route('**/', async route => {
  const resp = await route.fetch();
  let body = await resp.text();
  body = body.replace('http://localhost:1337/api', 'http://127.0.0.1:1399/api');
  await route.fulfill({ response: resp, body });
});

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(3000);

const res = await page.evaluate(() => {
  const q = s => document.querySelectorAll(s).length;
  return {
    services: q('section#ceny .zona'),
    portfolioTabs: q('.vkl button'),
    gallery: q('.galereya figure'),
    reviews: q('.otzyv'),
    training: q('.kurs'),
    faqs: q('.voprosy details'),
    contactsSocial: q('.svyaz a'),
    footerLogo: !!document.querySelector('footer.podval .znak b'),
    heroImg: document.querySelector('.geroj-foto img')?.src || '',
    siteDataStatus: window.siteData?.status || null,
    overlayDisplay: getComputedStyle(document.getElementById('loading-overlay')).display,
  };
});
await page.screenshot({ path: path.join(OUT, 'page.png'), fullPage: true });
fs.writeFileSync(path.join(OUT, 'render-check.json'), JSON.stringify({ res, errors: errors.slice(0, 10) }, null, 2));
console.log(JSON.stringify({ res, errors: errors.slice(0, 10) }, null, 2));
await browser.close();