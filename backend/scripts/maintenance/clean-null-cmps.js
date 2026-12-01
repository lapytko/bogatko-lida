/**
 * Stage 2: remove NULL component_type duplicate rows from *_cmps.
 * Only deletes rows where component_type IS NULL AND an exact duplicate
 * (same entity_id, cmp_id, field) with a non-NULL component_type exists.
 * Modes: --dry-run (default) | --apply
 */
const path = require('node:path');
const fs = require('node:fs');

const APPLY = process.argv.includes('--apply');
const OUT = path.join(__dirname, '..', '..', '..', '_audit', 'stage2');
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const { createStrapi } = require('@strapi/strapi');
  const strapi = await createStrapi({ serveAdminPanel: false }).load();
  const knex = strapi.db.connection;

  // find all *_cmps tables with a component_type column
  const tables = await knex.raw("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%_cmps'");
  const cmpsTables = tables.map(r => r.name);
  const plan = [];
  for (const t of cmpsTables) {
    const cols = (await knex.raw(`PRAGMA table_info(${t})`)).map(c => c.name);
    if (!cols.includes('component_type')) continue;
    const nullRows = await knex(t).whereNull('component_type');
    for (const nr of nullRows) {
      const dup = await knex(t)
        .where({ entity_id: nr.entity_id, cmp_id: nr.cmp_id, field: nr.field })
        .whereNotNull('component_type')
        .first();
      plan.push({ table: t, id: nr.id, entity_id: nr.entity_id, cmp_id: nr.cmp_id, field: nr.field, hasValidDuplicate: !!dup, validId: dup?.id });
    }
  }

  const deletable = plan.filter(p => p.hasValidDuplicate);
  const report = { mode: APPLY ? 'apply' : 'dry-run', plan, deletable: deletable.map(p => ({ table: p.table, id: p.id })), deleted: [] };

  if (APPLY) {
    for (const p of deletable) {
      await knex(p.table).where({ id: p.id }).del();
      report.deleted.push({ table: p.table, id: p.id });
    }
  }

  fs.writeFileSync(path.join(OUT, 'null-cleanup-result.json'), JSON.stringify(report, null, 2));
  console.log(`mode=${report.mode} nullRows=${plan.length} deletable=${deletable.length} deleted=${report.deleted.length}`);
  for (const p of plan) console.log(`  ${p.table} id=${p.id} field=${p.field} validDup=${p.hasValidDuplicate}(id ${p.validId})`);

  await strapi.destroy();
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });