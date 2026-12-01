const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');
console.log('services (is_active, published_at):');
db.prepare('SELECT id, name, is_active, published_at, locale FROM services LIMIT 5').all().forEach(r => console.log(r));
console.log('reviews (is_active, published_at):');
db.prepare('SELECT id, author, is_active, published_at, locale FROM reviews LIMIT 5').all().forEach(r => console.log(r));
console.log('faqs (is_active, published_at):');
db.prepare('SELECT id, question, is_active, published_at, locale FROM faqs LIMIT 5').all().forEach(r => console.log(r));