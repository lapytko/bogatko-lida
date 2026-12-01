// Stage 0 helper: backup DB + uploads, create work copy, gather baseline stats.
// Read-only with respect to the source DB. Uses better-sqlite3 readonly connections.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUDIT = path.resolve(__dirname, '..');
const ROOT = path.resolve(AUDIT, '..');
const BACKEND = path.join(ROOT, 'backend');
const SRC_DB = path.join(BACKEND, '.tmp', 'data.db');
const SRC_UPLOADS = path.join(BACKEND, 'public', 'uploads');

function sha256(file) {
  const buf = fs.readFileSync(file);
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function ts() {
  return new Date().toISOString().replace(/[:.]/g, '-');
}

const timestamp = ts();
const backupDir = path.join(AUDIT, 'backups', timestamp);
fs.mkdirSync(backupDir, { recursive: true });

// 1. Copy DB
const dbDest = path.join(backupDir, 'data.db');
fs.copyFileSync(SRC_DB, dbDest);

// 2. Copy uploads
const uploadsDest = path.join(backupDir, 'uploads');
fs.cpSync(SRC_UPLOADS, uploadsDest, { recursive: true });

// 3. SHA-256 of source DB (before) and backup
const srcShaBefore = sha256(SRC_DB);
const backupSha = sha256(dbDest);
const shaLines = [
  `# SHA-256 ${timestamp}`,
  `source data.db: ${srcShaBefore}`,
  `backup data.db: ${backupSha}`,
  `match: ${srcShaBefore === backupSha}`,
  '',
];
fs.writeFileSync(path.join(backupDir, 'SHA256.txt'), shaLines.join('\n'));

// 4. Work copy
const workDir = path.join(AUDIT, 'work');
fs.mkdirSync(workDir, { recursive: true });
const workCopy = path.join(workDir, 'data.copy.db');
fs.copyFileSync(SRC_DB, workCopy);

// 5. Read-only DB inspection
import { createRequire } from 'node:module';
const require = createRequire(path.join(BACKEND, 'package.json'));
const Database = require('better-sqlite3');
const db = new Database(workCopy, { readonly: true });

const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").all().map(r => r.name);

const contentTables = tables.filter(t =>
  /^(homepage|site_settings|services|portfolio_works|gallery_images|reviews|training_courses|faqs)$/.test(t)
);

const stats = {};
for (const t of contentTables) {
  const total = db.prepare(`SELECT COUNT(*) c FROM ${t}`).get().c;
  let draft = 0, pub = 0;
  try {
    draft = db.prepare(`SELECT COUNT(*) c FROM ${t} WHERE published_at IS NULL`).get().c;
    pub = db.prepare(`SELECT COUNT(*) c FROM ${t} WHERE published_at IS NOT NULL`).get().c;
  } catch (e) { /* table may lack published_at */ }
  const docIds = db.prepare(`SELECT COUNT(DISTINCT document_id) c FROM ${t}`).get().c;
  stats[t] = { total, draft, pub, docIds };
}

// component_type NULL rows in *_cmps
const cmpsTables = tables.filter(t => t.endsWith('_cmps'));
const nullCmps = {};
for (const t of cmpsTables) {
  try {
    const rows = db.prepare(`SELECT id, entity_id, cmp_id, field, component_type FROM ${t} WHERE component_type IS NULL`).all();
    if (rows.length) nullCmps[t] = rows;
  } catch (e) { /* no component_type col */ }
}

// empty *_cmps
const emptyCmps = {};
for (const t of cmpsTables) {
  const c = db.prepare(`SELECT COUNT(*) c FROM ${t}`).get().c;
  if (c === 0) emptyCmps[t] = 0;
}

// duplicate media links
let dupMedia = [];
try {
  dupMedia = db.prepare(`
    SELECT file_id, related_id, related_type, field, COUNT(*) c
    FROM files_related_mph
    GROUP BY file_id, related_id, related_type, field
    HAVING c > 1
  `).all();
} catch (e) { /* table name may differ */ }

// orphan components in components_shared_*
const sharedTables = tables.filter(t => t.startsWith('components_shared_'));
const orphans = {};
// collect all referenced cmp ids per table
for (const t of sharedTables) {
  const all = db.prepare(`SELECT id FROM ${t}`).all().map(r => r.id);
  // find referencing *_cmps tables
  const refTables = cmpsTables.filter(ct => {
    try {
      const cols = db.prepare(`PRAGMA table_info(${ct})`).all().map(c => c.name);
      return cols.includes('cmp_id') && cols.includes('component_type');
    } catch { return false; }
  });
  const referenced = new Set();
  for (const rt of refTables) {
    // component_type stored like 'shared.hero-button'; table is components_shared_hero_buttons
    const suffix = t.replace('components_shared_', '');
    try {
      const rows = db.prepare(`SELECT cmp_id FROM ${rt} WHERE component_type LIKE ?`).all(`%${suffix}`);
      rows.forEach(r => referenced.add(r.cmp_id));
    } catch { /* ignore */ }
  }
  const orphanIds = all.filter(id => !referenced.has(id));
  if (orphanIds.length) orphans[t] = orphanIds;
}

// uploads file count vs files table
const uploadsCount = (fs.readdirSync(SRC_UPLOADS, { recursive: true })).filter(f => {
  try { return fs.statSync(path.join(SRC_UPLOADS, f)).isFile(); } catch { return false; }
}).length;
let filesTableCount = 0;
try { filesTableCount = db.prepare('SELECT COUNT(*) c FROM files').get().c; } catch {}

db.close();

const report = { timestamp, srcShaBefore, backupSha, stats, nullCmps, emptyCmps, dupMedia, orphans, uploadsCount, filesTableCount, tables };

fs.writeFileSync(path.join(AUDIT, 'baseline', 'baseline-data.json'), JSON.stringify(report, null, 2));

// verify restore: open backup read-only, compare counts
const rdb = new Database(dbDest, { readonly: true });
const restoreOk = contentTables.every(t => {
  const c = rdb.prepare(`SELECT COUNT(*) c FROM ${t}`).get().c;
  return c === stats[t].total;
});
rdb.close();

console.log(JSON.stringify({ timestamp, backupDir, srcShaBefore, backupSha, workCopy, restoreOk, stats, nullCmps, emptyCmps, dupMediaCount: dupMedia.length, orphans, uploadsCount, filesTableCount }, null, 2));