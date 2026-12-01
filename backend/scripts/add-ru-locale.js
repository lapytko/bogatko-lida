const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');

console.log('Adding Russian locale...');

// Check if ru already exists
const existing = db.prepare("SELECT * FROM i18n_locale WHERE code = 'ru'").get();
if (existing) {
  console.log('Russian locale already exists:', existing);
} else {
  // Add Russian locale
  const stmt = db.prepare(`
    INSERT INTO i18n_locale (document_id, name, code, created_at, updated_at, published_at)
    VALUES (?, ?, ?, datetime('now'), datetime('now'), datetime('now'))
  `);
  
  const crypto = require('crypto');
  const docId = crypto.randomBytes(12).toString('base64url');
  
  stmt.run(docId, 'Russian (ru)', 'ru');
  console.log('Added Russian locale with documentId:', docId);
  
  // Update the English locale to not be default (if there's an is_default column)
  // Check table schema
  console.log('\nSchema:', db.prepare("PRAGMA table_info(i18n_locale)").all());
}

console.log('\n=== I18N_LOCALE after ===');
console.log(db.prepare('SELECT * FROM i18n_locale').all());

db.close();