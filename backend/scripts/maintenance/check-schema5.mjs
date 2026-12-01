import D from 'better-sqlite3';
const db = new D('G:/chernovik-9f79de019f99d0a609c9d5363b6926b7855871ab/bogatko-lida/backend/.tmp/data.db');

// Check contact_cmps for directions
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%contact%'").all();
console.log('contact tables:', tables);

tables.forEach(t => {
  const cols = db.prepare('PRAGMA table_info(' + t.name + ')').all().map(c => c.name);
  console.log(t.name + ' columns:', cols);
  const rows = db.prepare('SELECT * FROM ' + t.name).all();
  console.log(t.name + ' rows:', rows);
});

db.close();