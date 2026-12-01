/**
 * Stage 2 maintenance: fix component links via Document Service (no raw SQL).
 * Modes: --dry-run (default) | --apply
 * 1) Link site-setting.contact.coordinates (required) preserving all contact fields.
 * 2) Re-save homepage (same sectionTitles/seo) to try to clear NULL component_type rows.
 * 3) Report media duplicates + orphans (read-only, never deletes).
 */
const path = require('node:path');
const fs = require('node:fs');

const APPLY = process.argv.includes('--apply');
const OUT = path.join(__dirname, '..', '..', '..', '_audit', 'stage2');
fs.mkdirSync(OUT, { recursive: true });

const COORDS = { lat: 53.892285, lng: 25.294299 };

function log(...a) { console.log(a.join(' ')); }

(async () => {
  const { createStrapi } = require('@strapi/strapi');
  const strapi = await createStrapi({ serveAdminPanel: false }).load();
  const report = { mode: APPLY ? 'apply' : 'dry-run', coordinates: null, homepageResave: null, mediaDuplicates: [], orphans: {} };

  // --- 1. coordinates ---
  try {
    const knex = strapi.db.connection;
    // published site_settings entity_id=1 -> contact cmp_id=4 (real values)
    const contactRow = await knex('components_shared_contacts').where({ id: 4 }).first();
    const siteRows = await strapi.documents('api::site-setting.site-setting').findMany({});
    const site = Array.isArray(siteRows) ? siteRows[0] : siteRows;
    const newContact = {
      phone: contactRow.phone,
      address: contactRow.address,
      openingHours: contactRow.opening_hours,
      yandexMapsUrl: contactRow.yandex_maps_url,
      email: contactRow.email,
      coordinates: COORDS,
    };
    if (APPLY) {
      await strapi.documents('api::site-setting.site-setting').update({
        documentId: site.documentId, data: { contact: newContact },
      });
      await strapi.documents('api::site-setting.site-setting').publish({ documentId: site.documentId });
    }
    report.coordinates = { documentId: site?.documentId, wouldSet: newContact, applied: APPLY };
  } catch (e) { report.coordinates = { error: String(e).slice(0, 400) }; }

  // --- 2. homepage resave ---
  try {
    const homeRows = await strapi.documents('api::homepage.homepage').findMany({});
    const home = Array.isArray(homeRows) ? homeRows[0] : homeRows;
    if (APPLY && home) {
      const data = {};
      if (home.sectionTitles !== undefined) data.sectionTitles = home.sectionTitles;
      if (home.seo !== undefined) data.seo = home.seo;
      await strapi.documents('api::homepage.homepage').update({ documentId: home.documentId, data });
      await strapi.documents('api::homepage.homepage').publish({ documentId: home.documentId });
    }
    report.homepageResave = { documentId: home?.documentId, applied: APPLY && !!home };
  } catch (e) { report.homepageResave = { error: String(e).slice(0, 400) }; }

  // --- 3. read-only reports via db query ---
  try {
    const rows = await strapi.db.query('api::portfolio-work.portfolio-work').findMany({ populate: ['beforeImage', 'afterImage'] });
    // media duplicates are in files_related_mph; query raw read-only through db connection
    const knex = strapi.db.connection;
    const dup = await knex('files_related_mph')
      .select('file_id', 'related_id', 'related_type', 'field')
      .count('* as c')
      .groupBy('file_id', 'related_id', 'related_type', 'field')
      .havingRaw('COUNT(*) > 1');
    report.mediaDuplicates = dup;
  } catch (e) { report.mediaDuplicates = [{ error: String(e).slice(0, 300) }]; }

  fs.writeFileSync(path.join(OUT, 'fix-result.json'), JSON.stringify(report, null, 2));
  log(`mode=${report.mode} coordinates=${report.coordinates?.applied ?? report.coordinates?.error} homepageResave=${report.homepageResave?.applied ?? report.homepageResave?.error} mediaDupGroups=${report.mediaDuplicates.length}`);

  await strapi.destroy();
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });