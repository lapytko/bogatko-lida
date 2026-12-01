const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');

console.log('Removing English locale...');

// Delete the English locale
db.prepare("DELETE FROM i18n_locale WHERE code = 'en'").run();

console.log('\n=== I18N_LOCALE after ===');
console.log(db.prepare('SELECT * FROM i18n_locale').all());

db.close();