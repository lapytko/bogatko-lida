import { createRequire } from 'node:module';
const require = createRequire('G:/chernovik-9f79de019f99d0a609c9d5363b6926b7855871ab/bogatko-lida/backend/package.json');
const D = require('better-sqlite3');
const db = new D('G:/chernovik-9f79de019f99d0a609c9d5363b6926b7855871ab/bogatko-lida/backend/.tmp/data.db', { readonly: true });
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE 'components_shared_%'").all().map(r => r.name);
const cmps = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%_cmps'").all().map(r => r.name);
const out = {};
for (const t of tables) {
  const ids = db.prepare('SELECT id FROM ' + t).all().map(r => r.id);
  const ref = new Set();
  const suffix = t.replace('components_shared_', '');
  for (const ct of cmps) {
    try { const rows = db.prepare('SELECT cmp_id FROM ' + ct + ' WHERE component_type LIKE ?').all('%' + suffix); rows.forEach(r => ref.add(r.cmp_id)); } catch (e) {}
  }
  const orph = ids.filter(i => !ref.has(i));
  if (orph.length) out[t] = orph;
}
console.log(JSON.stringify(out, null, 2));
db.close();