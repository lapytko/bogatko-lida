const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');

const tables = ['services', 'portfolio_works', 'gallery_images', 'reviews', 'training_courses', 'faqs'];
tables.forEach(t => {
  const rows = db.prepare('SELECT id FROM ' + t + ' ORDER BY id').all();
  if (rows.length > 6) {
    const keep = rows.slice(0, 6).map(r => r.id);
    const placeholders = keep.map(() => '?').join(',');
    db.prepare('DELETE FROM ' + t + ' WHERE id NOT IN (' + placeholders + ')').run(...keep);
    console.log('Cleaned ' + t + ': ' + rows.length + ' -> ' + keep.length);
  }
});

['homepage', 'site_settings'].forEach(t => {
  const rows = db.prepare('SELECT id FROM ' + t + ' ORDER BY id').all();
  if (rows.length > 1) {
    const keep = rows[0].id;
    db.prepare('DELETE FROM ' + t + ' WHERE id != ?').run(keep);
    console.log('Cleaned ' + t + ': ' + rows.length + ' -> 1');
  }
});
console.log('Done');