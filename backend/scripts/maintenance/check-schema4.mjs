import D from 'better-sqlite3';
const db = new D('G:/chernovik-9f79de019f99d0a609c9d5363b6926b7855871ab/bogatko-lida/backend/.tmp/data.db');
const cols = db.prepare('PRAGMA table_info(site_settings_cmps)').all().map(c => c.name);
console.log('site_settings_cmps columns:', cols);
const rows = db.prepare('SELECT * FROM site_settings_cmps').all();
console.log('site_settings_cmps rows:', rows);
db.close();