const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');
console.log('Component tables:');
db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%shared%'").all().forEach(t => console.log(t.name));