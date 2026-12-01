const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');
console.log('=== I18N tables ===');
console.log(db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%i18n%'").all());
console.log('\n=== PLUGIN tables ===');
console.log(db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%plugin%'").all());
db.close();