import D from 'better-sqlite3';
const db = new D('G:/chernovik-9f79de019f99d0a609c9d5363b6926b7855871ab/bogatko-lida/backend/.tmp/data.db');
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%homepage%' OR name LIKE '%price_highlight%'").all();
console.log('tables:', tables);

// Check for join tables
const joinTables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND (name LIKE '%homepage__price_highlight%' OR name LIKE '%price_highlight__homepage%')").all();
console.log('join tables:', joinTables);

joinTables.forEach(t => {
  const cols = db.prepare('PRAGMA table_info(' + t.name + ')').all().map(c => c.name);
  console.log(t.name + ' columns:', cols);
  const rows = db.prepare('SELECT * FROM ' + t.name).all();
  console.log(t.name + ' rows:', rows);
});
db.close();