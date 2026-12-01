/**
 * Stage 6: idempotently populate new additive CMS fields from index.html values.
 * Modes: --dry-run (default) | --apply. Uses Document Service (no raw SQL).
 * Does not overwrite non-empty existing values (except heroTitle/heroDescription accents).
 */
const path = require('node:path');
const fs = require('node:fs');

const APPLY = process.argv.includes('--apply');
const OUT = path.join(__dirname, '..', '..', '..', '_audit', 'stage6');
fs.mkdirSync(OUT, { recursive: true });

const META = ['id', 'documentId', 'createdAt', 'updatedAt', 'publishedAt', 'createdBy', 'updatedBy', 'localizations'];
function strip(o) { const d = { ...o }; META.forEach(k => delete d[k]); return d; }
function isMedia(x) { return x && typeof x === 'object' && ('formats' in x || 'mime' in x || 'hash' in x); }
// Strip component ids so Document Service re-links components (avoids "not related to the
// entity" errors from stale component relations in the legacy DB). NOTE: single-run seed;
// re-applying re-inserts component rows (orphan debt), so run once on a fresh DB.
function stripCompIds(data) {
  const d = { ...data };
  for (const [k, v] of Object.entries(d)) {
    if (Array.isArray(v)) d[k] = v.map(x => (x && typeof x === 'object' && !isMedia(x)) ? strip(x) : x);
    else if (v && typeof v === 'object' && !isMedia(v)) d[k] = strip(v);
  }
  return d;
}

const PRICE_HIGHLIGHTS = [
  { value: '290 Br', caption: 'брови или губы' },
  { value: 'от 190 Br', caption: 'межресничка и стрелки' },
  { value: 'от 260 Br', caption: 'перекрытие старого татуажа' },
  { value: '0 Br', caption: 'консультация и эскиз' },
];
const DIRECTIONS = [
  { text: 'Остановка «Районная поликлиника», 244 м' },
  { text: 'Рядом есть парковка' },
  { text: 'Вторник–суббота, 11:00–20:00, по предварительной записи' },
];
const TAB_LABELS = ['Губы', 'Стрелки', 'Старая стрелка', 'Серые брови', 'Брови'];
const GALLERY_LAYOUT = ['tall', 'default', 'default', 'tall', 'wide'];

function log(...a) { console.log(a.join(' ')); }

(async () => {
  const { createStrapi } = require('@strapi/strapi');
  const strapi = await createStrapi({ serveAdminPanel: false }).load();
  const report = { mode: APPLY ? 'apply' : 'dry-run', homepage: null, siteSetting: null, portfolio: [], gallery: [], deferred: [] };

  // ---- homepage ----
  try {
    const rows = await strapi.documents('api::homepage.homepage').findMany({ status: 'published', populate: ['heroImage', 'masterImage', 'heroButtons', 'benefits', 'sectionTitles', 'seo', 'priceHighlights'] });
    const h = Array.isArray(rows) ? rows[0] : rows;
    const data = strip(h);
    data.heroEyebrow = h.heroEyebrow || 'Перманентный макияж в Лиде';
    data.heroCaption = h.heroCaption || 'Мастер-инструктор по перманенту и ламинированию';
    data.ratingCount = h.ratingCount ?? 10;
    data.ratingLabel = h.ratingLabel || 'оценок на Яндекс Картах';
    data.masterRole = h.masterRole || 'мастер-инструктор';
    data.masterQuoteAuthor = h.masterQuoteAuthor || 'Ольга, отзыв на Яндекс Картах';
    if (!h.priceHighlights || !h.priceHighlights.length) data.priceHighlights = PRICE_HIGHLIGHTS;
    // accents (only if current value matches expected without markup)
    if (h.heroTitle === 'Брови, губы и стрелки, которые не нужно рисовать по утрам') {
      data.heroTitle = 'Брови, губы и стрелки, которые [[не нужно рисовать]] по утрам';
    }
    if (h.heroDescription && h.heroDescription.includes('Консультация и эскиз бесплатно.') && !h.heroDescription.includes('**')) {
      data.heroDescription = h.heroDescription.replace('Консультация и эскиз бесплатно.', '**Консультация и эскиз бесплатно.**');
    }
    // section-titles headings
    const st = h.sectionTitles || {};
    data.sectionTitles = {
      ...st,
      portfolioHeading: st.portfolioHeading || 'Потяните шторку и сравните [[сами]]',
      servicesHeading: st.servicesHeading || 'Отметьте, что хотите, и отправьте [[одним сообщением]]',
      servicesNote: st.servicesNote || 'Цены из карточки студии на Яндекс Картах. Точную стоимость Екатерина назовёт на консультации: она зависит от техники и исходника.',
      reviewsHeading: st.reviewsHeading || 'Что пишут [[клиентки]]',
      trainingHeading: st.trainingHeading || 'Хотите сами стать мастером? [[Научу]]',
      faqHeading: st.faqHeading || 'Коротко о главном',
    };
    if (APPLY) {
      await strapi.documents('api::homepage.homepage').update({ documentId: h.documentId, data: stripCompIds(data) });
      await strapi.documents('api::homepage.homepage').publish({ documentId: h.documentId });
    }
    report.homepage = { documentId: h.documentId, applied: APPLY };
  } catch (e) { report.deferred.push({ uid: 'homepage', reason: String(e).slice(0, 300) }); }

  // ---- site-setting ----
  try {
    const rows = await strapi.documents('api::site-setting.site-setting').findMany({ status: 'published', populate: ['logo', 'contact', 'contact.coordinates', 'contact.directions', 'socialLinks', 'seo'] });
    const s = Array.isArray(rows) ? rows[0] : rows;
    const data = strip(s);
    data.tagline = s.tagline || 'Перманентный макияж · Лида';
    const contact = s.contact || {};
    data.contact = { ...contact };
    if (!contact.coordinates) data.contact.coordinates = { lat: 53.892285, lng: 25.294299 };
    if (!contact.directions || !contact.directions.length) data.contact.directions = DIRECTIONS;
    const social = s.socialLinks || {};
    data.socialLinks = {
      ...social,
      telegramHandle: social.telegramHandle || 'katja_lami',
      instagramHandle: social.instagramHandle || 'ekarerina_bogatko_pm',
    };
    if (APPLY) {
      await strapi.documents('api::site-setting.site-setting').update({ documentId: s.documentId, data: stripCompIds(data) });
      await strapi.documents('api::site-setting.site-setting').publish({ documentId: s.documentId });
    }
    report.siteSetting = { documentId: s.documentId, applied: APPLY };
  } catch (e) { report.deferred.push({ uid: 'site-setting', reason: String(e).slice(0, 300) }); }

  // ---- portfolio-work tabLabel ----
  try {
    const rows = await strapi.documents('api::portfolio-work.portfolio-work').findMany({ status: 'published', populate: ['beforeImage', 'afterImage'] });
    const list = Array.isArray(rows) ? rows : [];
    for (let i = 0; i < list.length; i++) {
      const w = list[i];
      if (w.tabLabel) { report.portfolio.push({ documentId: w.documentId, skipped: 'has tabLabel' }); continue; }
      const label = TAB_LABELS[i] || '';
      if (APPLY && label) {
        await strapi.documents('api::portfolio-work.portfolio-work').update({ documentId: w.documentId, data: { tabLabel: label } });
        await strapi.documents('api::portfolio-work.portfolio-work').publish({ documentId: w.documentId });
      }
      report.portfolio.push({ documentId: w.documentId, tabLabel: label, applied: APPLY && !!label });
    }
  } catch (e) { report.deferred.push({ uid: 'portfolio-work', reason: String(e).slice(0, 300) }); }

  // ---- gallery-image layout ----
  try {
    const rows = await strapi.documents('api::gallery-image.gallery-image').findMany({ status: 'published', populate: ['image'] });
    const list = Array.isArray(rows) ? rows : [];
    for (let i = 0; i < list.length; i++) {
      const g = list[i];
      const layout = GALLERY_LAYOUT[i] || 'default';
      if (APPLY) {
        await strapi.documents('api::gallery-image.gallery-image').update({ documentId: g.documentId, data: { layout } });
        await strapi.documents('api::gallery-image.gallery-image').publish({ documentId: g.documentId });
      }
      report.gallery.push({ documentId: g.documentId, layout, applied: APPLY });
    }
  } catch (e) { report.deferred.push({ uid: 'gallery-image', reason: String(e).slice(0, 300) }); }

  fs.writeFileSync(path.join(OUT, 'seed-result.json'), JSON.stringify(report, null, 2));
  log(`mode=${report.mode} homepage=${report.homepage?.applied ?? report.deferred} siteSetting=${report.siteSetting?.applied ?? report.deferred} portfolio=${report.portfolio.length} gallery=${report.gallery.length} deferred=${report.deferred.length}`);
  if (report.deferred.length) log('deferred:', JSON.stringify(report.deferred, null, 2));

  await strapi.destroy();
  process.exit(report.deferred.length ? 2 : 0);
})().catch(e => { console.error(e); process.exit(1); });