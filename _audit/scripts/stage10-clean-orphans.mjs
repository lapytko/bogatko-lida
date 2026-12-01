import D from 'better-sqlite3';
const db = new D('G:/chernovik-9f79de019f99d0a609c9d5363b6926b7855871ab/bogatko-lida/backend/.tmp/data.db');

console.log('=== Orphan cleanup ===');

// price_highlights: keep only those linked from homepage.priceHighlights (4 latest by id)
const linkedPH = db.prepare(`
  SELECT json_each.value as id
  FROM homepage, json_each(homepage.priceHighlights)
`).all().map(r => r.id);
console.log('Linked price_highlights:', linkedPH);

const allPH = db.prepare('SELECT id FROM components_shared_price_highlights ORDER BY id').all().map(r => r.id);
console.log('All price_highlights:', allPH);

const orphanPH = allPH.filter(id => !linkedPH.includes(id));
console.log('Orphan price_highlights to delete:', orphanPH);

if (orphanPH.length) {
  const placeholders = orphanPH.map(() => '?').join(',');
  db.prepare(`DELETE FROM components_shared_price_highlights WHERE id IN (${placeholders})`).run(...orphanPH);
  console.log(`Deleted ${orphanPH.length} orphan price_highlights`);
}

// directions: keep only those linked from site_settings.contact.directions (3 latest by id)
const linkedDir = db.prepare(`
  SELECT c.id
  FROM components_shared_direction_items c
  JOIN site_settings s ON json_extract(s.contact, '$.directions') LIKE '%' || c.id || '%'
`).all().map(r => r.id);
console.log('Linked directions:', linkedDir);

const allDir = db.prepare('SELECT id FROM components_shared_direction_items ORDER BY id').all().map(r => r.id);
console.log('All directions:', allDir);

const orphanDir = allDir.filter(id => !linkedDir.includes(id));
console.log('Orphan directions to delete:', orphanDir);

if (orphanDir.length) {
  const placeholders = orphanDir.map(() => '?').join(',');
  db.prepare(`DELETE FROM components_shared_direction_items WHERE id IN (${placeholders})`).run(...orphanDir);
  console.log(`Deleted ${orphanDir.length} orphan directions`);
}

// section_titles: keep only the one linked from homepage
const linkedST = db.prepare(`
  SELECT json_extract(homepage.sectionTitles, '$.id') as id
  FROM homepage
`).get();
console.log('Linked section_titles:', linkedST);

const allST = db.prepare('SELECT id FROM components_shared_section_titles ORDER BY id').all().map(r => r.id);
console.log('All section_titles:', allST);

const orphanST = allST.filter(id => id !== linkedST?.id);
console.log('Orphan section_titles to delete:', orphanST);

if (orphanST.length) {
  const placeholders = orphanST.map(() => '?').join(',');
  db.prepare(`DELETE FROM components_shared_section_titles WHERE id IN (${placeholders})`).run(...orphanST);
  console.log(`Deleted ${orphanST.length} orphan section_titles`);
}

// contact: keep only the one linked from site_settings
const linkedContact = db.prepare(`
  SELECT json_extract(site_settings.contact, '$.id') as id
  FROM site_settings
`).get();
console.log('Linked contact:', linkedContact);

const allContact = db.prepare('SELECT id FROM components_shared_contacts ORDER BY id').all().map(r => r.id);
console.log('All contacts:', allContact);

const orphanContact = allContact.filter(id => id !== linkedContact?.id);
console.log('Orphan contacts to delete:', orphanContact);

if (orphanContact.length) {
  const placeholders = orphanContact.map(() => '?').join(',');
  db.prepare(`DELETE FROM components_shared_contacts WHERE id IN (${placeholders})`).run(...orphanContact);
  console.log(`Deleted ${orphanContact.length} orphan contacts`);
}

// social_links: keep only the one linked from site_settings
const linkedSocial = db.prepare(`
  SELECT json_extract(site_settings.socialLinks, '$.id') as id
  FROM site_settings
`).get();
console.log('Linked social_links:', linkedSocial);

const allSocial = db.prepare('SELECT id FROM components_shared_social_links ORDER BY id').all().map(r => r.id);
console.log('All social_links:', allSocial);

const orphanSocial = allSocial.filter(id => id !== linkedSocial?.id);
console.log('Orphan social_links to delete:', orphanSocial);

if (orphanSocial.length) {
  const placeholders = orphanSocial.map(() => '?').join(',');
  db.prepare(`DELETE FROM components_shared_social_links WHERE id IN (${placeholders})`).run(...orphanSocial);
  console.log(`Deleted ${orphanSocial.length} orphan social_links`);
}

console.log('=== Cleanup complete ===');
db.close();