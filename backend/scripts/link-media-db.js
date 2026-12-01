// LEGACY DB SCRIPT — writes to the DB bypassing Strapi Document Service and may delete content.
// Guard: refuse to run unless ALLOW_LEGACY_DB_SCRIPTS=1. See backend/scripts/LEGACY_README.md.
if (process.env.ALLOW_LEGACY_DB_SCRIPTS !== '1') {
  console.error('Скрипт пишет в БД в обход Strapi Document Service и может удалить контент. См. backend/scripts/LEGACY_README.md');
  process.exit(1);
}
const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');

console.log('🔧 Creating media relations in database...\n');

try {
  // Enable foreign keys
  db.pragma('foreign_keys = ON');

  // Helper to insert into files_related_mph
  // Structure: id, related_id, related_type, field, files_id, order, created_at, updated_at
  const stmt = db.prepare(`
    INSERT INTO files_related_mph (file_id, related_id, related_type, field, "order")
    VALUES (?, ?, ?, ?, ?)
  `);

  // ============================================================
  // Services: image field
  // ============================================================
  console.log('1. Linking Service images...');
  const serviceImages = [
    { docId: 'u227odxr8c5n2sq8lase0q24', fileId: 4 },   // Брови - z-brovi.webp
    { docId: 'qmdeeqkj35231b58n98qlmyn', fileId: 5 },   // Губы - z-guby.webp
    { docId: 'etaq4qzix1630qpzwtvvhcwq', fileId: 6 },   // Веки - z-veki.webp
    { docId: 'que1lf9zsrq1d57vjccdm0j5', fileId: 7 },   // Исправить старый татуаж - z-ispr.webp
    { docId: 'z06t78l1gmwrbv2kf4ifdefm', fileId: 8 },   // Удаление татуажа - z-udal.webp
    { docId: 'km9kxqvoqskaqnbtpy1k9irn', fileId: 9 },   // Ламинирование ресниц - z-lami.webp
  ];

  for (const svc of serviceImages) {
    const service = db.prepare('SELECT id FROM services WHERE document_id = ?').get(svc.docId);
    if (service) {
      stmt.run(svc.fileId, service.id, 'api::service.service', 'image', 0);
      console.log(`   ✅ ${svc.docId} -> file ${svc.fileId}`);
    }
  }

  // ============================================================
  // Portfolio Works: beforeImage, afterImage
  // ============================================================
  console.log('\n2. Linking Portfolio Works...');
  const portfolioImages = [
    { docId: 'mbsejugpwr0vrip1b1ahiw70', before: 10, after: 11 },  // Перманент губ
    { docId: 'e21yh3112qjkvvxhroreydvf', before: 12, after: 13 },  // Межресничка и стрелка
    { docId: 'khjepn562vwk3gyj5njwev07', before: 14, after: 15 },  // Исправление старой стрелки
    { docId: 'uf62hv6ag5cypka9z8pvx1vx', before: 16, after: 17 },  // Перекрытие серых бровей
    { docId: 'tzl3jwfwv0sp23k6lirscvok', before: 18, after: 19 },  // Коррекция контура бровей
  ];

  for (const work of portfolioImages) {
    const portfolio = db.prepare('SELECT id FROM portfolio_works WHERE document_id = ?').get(work.docId);
    if (portfolio) {
      stmt.run(work.before, portfolio.id, 'api::portfolio-work.portfolio-work', 'beforeImage', 0);
      stmt.run(work.after, portfolio.id, 'api::portfolio-work.portfolio-work', 'afterImage', 0);
      console.log(`   ✅ ${work.docId} -> before:${work.before} after:${work.after}`);
    }
  }

  // ============================================================
  // Gallery Images: image field
  // ============================================================
  console.log('\n3. Linking Gallery Images...');
  const galleryImages = [
    { docId: 'aez7l6wpns14z9iugprx6gog', fileId: 20 },  // g1
    { docId: 'r4z9w76kpcmufe6tlkjmdk23', fileId: 21 },  // g2
    { docId: 'rnnewkfnjgsdg3i8ri8qorzg', fileId: 22 },  // g3
    { docId: 'xsw3xwtpzc89gyn5se0j4jet', fileId: 23 },  // g4
    { docId: 'z6qc3lvgd7108w761idl7mcs', fileId: 24 },  // g5
  ];

  for (const img of galleryImages) {
    const gallery = db.prepare('SELECT id FROM gallery_images WHERE document_id = ?').get(img.docId);
    if (gallery) {
      stmt.run(img.fileId, gallery.id, 'api::gallery-image.gallery-image', 'image', 0);
      console.log(`   ✅ ${img.docId} -> file ${img.fileId}`);
    } else {
      console.log(`   ❌ ${img.docId} NOT FOUND`);
    }
  }

  // ============================================================
  // Homepage (single type): heroImage, masterImage
  // ============================================================
  console.log('\n4. Linking Homepage media...');
  const homepage = db.prepare('SELECT id FROM homepage WHERE document_id = ?').get('hpwynaao4v9beiwrp7ytayak');
  if (homepage) {
    stmt.run(1, homepage.id, 'api::homepage.homepage', 'heroImage', 0);      // geroj.webp
    stmt.run(3, homepage.id, 'api::homepage.homepage', 'masterImage', 0);    // master.webp
    console.log(`   ✅ Homepage heroImage -> file 1`);
    console.log(`   ✅ Homepage masterImage -> file 3`);
  }

  // ============================================================
  // Site Setting (single type): logo
  // ============================================================
  console.log('\n5. Linking Site Setting media...');
  const siteSetting = db.prepare('SELECT id FROM site_settings WHERE document_id = ?').get('aksf6fbdg9hb62u3854dpq4u');
  if (siteSetting) {
    stmt.run(25, siteSetting.id, 'api::site-setting.site-setting', 'logo', 0);  // og.png
    console.log(`   ✅ Site Setting logo -> file 25`);
  }

  console.log('\n🎉 All media relations created!');
  
} catch (error) {
  console.error('❌ Error:', error);
} finally {
  db.close();
}