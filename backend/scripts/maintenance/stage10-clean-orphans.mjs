import D from 'better-sqlite3';
const db = new D('G:/chernovik-9f79de019f99d0a609c9d5363b6926b7855871ab/bogatko-lida/backend/.tmp/data.db');

console.log('=== Orphan cleanup ===');

// 1. price_highlights: keep only cmp_ids 5,6,7,8 (linked to homepage entity_id 10)
const orphanPH = [1, 2, 3, 4];
const phResult = db.prepare(`DELETE FROM components_shared_price_highlights WHERE id IN (${orphanPH.map(() => '?').join(',')})`).run(...orphanPH);
console.log(`Deleted ${phResult.changes} orphan price_highlights`);

// Also clean homepage_cmps orphan links
const phLinksResult = db.prepare(`DELETE FROM homepage_cmps WHERE entity_id = 8 AND component_type = 'shared.price-highlight'`).run();
console.log(`Deleted ${phLinksResult.changes} orphan homepage_cmps links for price_highlights`);

// 2. directions: keep only cmp_ids 4,5,6 (linked to contact entity_id 9)
const orphanDir = [1, 2, 3];
const dirResult = db.prepare(`DELETE FROM components_shared_direction_items WHERE id IN (${orphanDir.map(() => '?').join(',')})`).run(...orphanDir);
console.log(`Deleted ${dirResult.changes} orphan directions`);

// Clean contact_cmps orphan links
const dirLinksResult = db.prepare(`DELETE FROM components_shared_contacts_cmps WHERE entity_id = 8 AND component_type = 'shared.direction-item'`).run();
console.log(`Deleted ${dirLinksResult.changes} orphan contact_cmps links for directions`);

// 3. section_titles: keep only cmp_id 11 (linked to homepage entity_id 10)
const orphanST = [10];
const stResult = db.prepare(`DELETE FROM components_shared_section_titles WHERE id IN (${orphanST.map(() => '?').join(',')})`).run(...orphanST);
console.log(`Deleted ${stResult.changes} orphan section_titles`);

// Clean homepage_cmps orphan links
const stLinksResult = db.prepare(`DELETE FROM homepage_cmps WHERE entity_id = 8 AND component_type = 'shared.section-titles'`).run();
console.log(`Deleted ${stLinksResult.changes} orphan homepage_cmps links for section_titles`);

// 4. contact: keep only cmp_id 9 (linked to site_settings entity_id 4)
const orphanContact = [8];
const contactResult = db.prepare(`DELETE FROM components_shared_contacts WHERE id IN (${orphanContact.map(() => '?').join(',')})`).run(...orphanContact);
console.log(`Deleted ${contactResult.changes} orphan contacts`);

// Clean site_settings_cmps orphan links
const contactLinksResult = db.prepare(`DELETE FROM site_settings_cmps WHERE entity_id = 2 AND component_type = 'shared.contact'`).run();
console.log(`Deleted ${contactLinksResult.changes} orphan site_settings_cmps links for contact`);

// 5. social_links: keep only cmp_id 8 (linked to site_settings entity_id 4)
const orphanSocial = [7];
const socialResult = db.prepare(`DELETE FROM components_shared_social_links WHERE id IN (${orphanSocial.map(() => '?').join(',')})`).run(...orphanSocial);
console.log(`Deleted ${socialResult.changes} orphan social_links`);

// Clean site_settings_cmps orphan links
const socialLinksResult = db.prepare(`DELETE FROM site_settings_cmps WHERE entity_id = 2 AND component_type = 'shared.social-links'`).run();
console.log(`Deleted ${socialLinksResult.changes} orphan site_settings_cmps links for social_links`);

// 6. seo: keep only cmp_ids 13 (homepage entity_id 10), 15 (site_settings entity_id 4)
const orphanSeo = [12, 13]; // Note: 12 was linked to old homepage entity_id 8, 13 to old site_settings entity_id 2
const seoResult = db.prepare(`DELETE FROM components_shared_seos WHERE id IN (${orphanSeo.map(() => '?').join(',')})`).run(...orphanSeo);
console.log(`Deleted ${seoResult.changes} orphan seo`);

// Clean homepage_cmps orphan links for seo
const seoLinksResult1 = db.prepare(`DELETE FROM homepage_cmps WHERE entity_id = 8 AND component_type = 'shared.seo'`).run();
console.log(`Deleted ${seoLinksResult1.changes} orphan homepage_cmps links for seo`);

// Clean site_settings_cmps orphan links for seo
const seoLinksResult2 = db.prepare(`DELETE FROM site_settings_cmps WHERE entity_id = 2 AND component_type = 'shared.seo'`).run();
console.log(`Deleted ${seoLinksResult2.changes} orphan site_settings_cmps links for seo`);

// 7. coordinates: keep only cmp_id 5 (linked to contact entity_id 9)
const orphanCoords = [4];
const coordsResult = db.prepare(`DELETE FROM components_shared_coordinates WHERE id IN (${orphanCoords.map(() => '?').join(',')})`).run(...orphanCoords);
console.log(`Deleted ${coordsResult.changes} orphan coordinates`);

// Clean contact_cmps orphan links for coordinates
const coordsLinksResult = db.prepare(`DELETE FROM components_shared_contacts_cmps WHERE entity_id = 8 AND component_type = 'shared.coordinates'`).run();
console.log(`Deleted ${coordsLinksResult.changes} orphan contact_cmps links for coordinates`);

// 8. Clean old homepage_cmps for entity_id 8 entirely
const oldHomepageLinks = db.prepare(`DELETE FROM homepage_cmps WHERE entity_id = 8`).run();
console.log(`Deleted ${oldHomepageLinks.changes} old homepage_cmps (entity_id 8)`);

// 9. Clean old site_settings_cmps for entity_id 2 entirely
const oldSiteSettingsLinks = db.prepare(`DELETE FROM site_settings_cmps WHERE entity_id = 2`).run();
console.log(`Deleted ${oldSiteSettingsLinks.changes} old site_settings_cmps (entity_id 2)`);

// 10. Clean old contact_cmps for entity_id 8 entirely
const oldContactLinks = db.prepare(`DELETE FROM components_shared_contacts_cmps WHERE entity_id = 8`).run();
console.log(`Deleted ${oldContactLinks.changes} old contact_cmps (entity_id 8)`);

// 11. Clean old contact component itself
const oldContactResult = db.prepare(`DELETE FROM components_shared_contacts WHERE id = 8`).run();
console.log(`Deleted ${oldContactResult.changes} old contact (id 8)`);

console.log('=== Cleanup complete ===');
db.close();