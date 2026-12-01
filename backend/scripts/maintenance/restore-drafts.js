/**
 * Stage 1 (v2) maintenance: ensure every document has a COMPLETE draft version
 * mirroring published (all fields + components), via Strapi 5 Document Service.
 * Modes: --dry-run (default) | --apply. Idempotent.
 */
const path = require('node:path');
const fs = require('node:fs');

const APPLY = process.argv.includes('--apply');

// populate per uid (components/media to mirror into the draft)
const UIDS = {
  'api::homepage.homepage': { kind: 'single', populate: ['heroImage', 'masterImage', 'heroButtons', 'benefits', 'sectionTitles', 'seo'] },
  'api::site-setting.site-setting': { kind: 'single', populate: ['logo', 'contact', 'socialLinks', 'seo'] },
  'api::service.service': { kind: 'collection', populate: ['image'] },
  'api::portfolio-work.portfolio-work': { kind: 'collection', populate: ['beforeImage', 'afterImage'] },
  'api::gallery-image.gallery-image': { kind: 'collection', populate: ['image'] },
  'api::review.review': { kind: 'collection', populate: [] },
  'api::training-course.training-course': { kind: 'collection', populate: ['image', 'program'] },
  'api::faq.faq': { kind: 'collection', populate: [] },
};

const META = ['id', 'documentId', 'createdAt', 'updatedAt', 'publishedAt', 'createdBy', 'updatedBy', 'localizations'];
function strip(data) { const d = { ...data }; META.forEach(k => delete d[k]); return d; }

// Strip ids from COMPONENT objects so the draft gets its own component rows;
// keep ids on MEDIA objects (detected by formats/mime/hash) since media is shared.
function isMedia(x) { return x && typeof x === 'object' && ('formats' in x || 'mime' in x || 'hash' in x); }
function stripCompIds(data) {
  const d = { ...data };
  for (const [k, v] of Object.entries(d)) {
    if (Array.isArray(v)) {
      d[k] = v.map(x => (x && typeof x === 'object' && !isMedia(x)) ? strip(x) : x);
    } else if (v && typeof v === 'object' && !isMedia(v)) {
      d[k] = strip(v);
    }
  }
  return d;
}

function log(...a) { console.log(a.join(' ')); }

(async () => {
  const { createStrapi } = require('@strapi/strapi');
  const strapi = await createStrapi({ serveAdminPanel: false }).load();
  const results = { mode: APPLY ? 'apply' : 'dry-run', updated: [], skipped: [], deferred: [] };

  for (const [uid, meta] of Object.entries(UIDS)) {
    let pubRows = [];
    try { pubRows = await strapi.documents(uid).findMany({ status: 'published', populate: meta.populate }); }
    catch (e) { results.deferred.push({ uid, reason: `findMany published: ${String(e).slice(0,200)}` }); continue; }
    const pubs = Array.isArray(pubRows) ? pubRows : (pubRows ? [pubRows] : []);

    for (const p of pubs) {
      if (!p?.documentId) continue;
      // skip the owner's test FAQ (already complete)
      if (uid === 'api::faq.faq' && p.documentId === 'phemzto3jy4kz0z9tp3181r1') { results.skipped.push({ uid, documentId: p.documentId, reason: 'owner test FAQ' }); continue; }
      if (APPLY) {
        try {
          await strapi.documents(uid).update({ documentId: p.documentId, data: stripCompIds(strip(p)) });
          results.updated.push({ uid, documentId: p.documentId });
        } catch (e) {
          results.deferred.push({ uid, documentId: p.documentId, reason: String(e).slice(0, 300) });
        }
      } else {
        results.updated.push({ uid, documentId: p.documentId, wouldUpdate: true });
      }
    }
  }

  const outDir = path.join(__dirname, '..', '..', '..', '_audit', 'stage1');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'restore-v2-result.json'), JSON.stringify(results, null, 2));
  log(`mode=${results.mode} updated=${results.updated.length} skipped=${results.skipped.length} deferred=${results.deferred.length}`);
  if (results.deferred.length) log('deferred:', JSON.stringify(results.deferred, null, 2));

  await strapi.destroy();
  process.exit(results.deferred.length ? 2 : 0);
})().catch(e => { console.error(e); process.exit(1); });