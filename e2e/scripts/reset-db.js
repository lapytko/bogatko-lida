import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// LEGACY DB SCRIPT — DELETE FROM all content tables. Guard: refuse unless ALLOW_LEGACY_DB_SCRIPTS=1.
if (process.env.ALLOW_LEGACY_DB_SCRIPTS !== '1') {
  console.error('Скрипт пишет в БД в обход Strapi Document Service и может удалить контент. См. backend/scripts/LEGACY_README.md');
  process.exit(1);
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, '../backend/.tmp/data.db');

if (!fs.existsSync(dbPath)) {
  console.error('Database file not found:', dbPath);
  process.exit(1);
}

const db = new Database(dbPath);

const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE 'knex_%' AND name NOT LIKE 'strapi_%'").all() as { name: string }[];

console.log('Resetting database...');
console.log('Found tables:', tables.map(t => t.name).join(', '));

for (const table of tables) {
  const count = db.prepare(`SELECT COUNT(*) as count FROM ${table.name}`).get() as { count: number };
  if (count.count > 0) {
    db.prepare(`DELETE FROM ${table.name}`).run();
    console.log(`  Cleared ${table.name} (${count.count} rows)`);
  }
}

db.close();
console.log('Database reset complete!');