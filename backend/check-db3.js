const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');
console.log('portfolio_works (is_active, published_at):');
db.prepare('SELECT id, title, is_active, published_at, locale FROM portfolio_works LIMIT 5').all().forEach(r => console.log(r));
console.log('gallery_images (is_active, published_at):');
db.prepare('SELECT id, alt, is_active, published_at, locale FROM gallery_images LIMIT 5').all().forEach(r => console.log(r));
console.log('training_courses (is_active, published_at):');
db.prepare('SELECT id, title, is_active, published_at, locale FROM training_courses LIMIT 5').all().forEach(r => console.log(r));