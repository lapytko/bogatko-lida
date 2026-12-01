const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');

console.log('=== TABLES ===');
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE 'knex_%'").all();
tables.forEach(t => console.log(t.name));

console.log('\n=== HOMEPAGE ===');
const homepage = db.prepare('SELECT * FROM homepage').all();
console.log(JSON.stringify(homepage, null, 2));

console.log('\n=== SITE_SETTINGS ===');
const siteSettings = db.prepare('SELECT * FROM site_settings').all();
console.log(JSON.stringify(siteSettings, null, 2));

console.log('\n=== COMPONENTS TABLES ===');
const components = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE 'components_%'").all();
components.forEach(t => console.log(t.name));

console.log('\n=== UPLOAD_FILES ===');
const uploads = db.prepare('SELECT * FROM files').all();
console.log(JSON.stringify(uploads, null, 2));

console.log('\n=== SERVICES ===');
const services = db.prepare('SELECT * FROM services').all();
console.log(JSON.stringify(services, null, 2));

console.log('\n=== TRAINING_COURSES ===');
const courses = db.prepare('SELECT * FROM training_courses').all();
console.log(JSON.stringify(courses, null, 2));

console.log('\n=== HOMEPAGE_CMPS ===');
const homepageCmps = db.prepare('SELECT * FROM homepage_cmps').all();
console.log(JSON.stringify(homepageCmps, null, 2));

console.log('\n=== SITE_SETTINGS_CMPS ===');
const siteSettingsCmps = db.prepare('SELECT * FROM site_settings_cmps').all();
console.log(JSON.stringify(siteSettingsCmps, null, 2));

console.log('\n=== TRAINING_COURSES_CMPS ===');
const trainingCmps = db.prepare('SELECT * FROM training_courses_cmps').all();
console.log(JSON.stringify(trainingCmps, null, 2));

console.log('\n=== COMPONENTS SHARED FEATURES ===');
const features = db.prepare('SELECT * FROM components_shared_features').all();
console.log(JSON.stringify(features, null, 2));

console.log('\n=== COMPONENTS SHARED PROGRAM ITEMS ===');
const programItems = db.prepare('SELECT * FROM components_shared_program_items').all();
console.log(JSON.stringify(programItems, null, 2));

console.log('\n=== COMPONENTS SHARED HERO BUTTONS ===');
const heroButtons = db.prepare('SELECT * FROM components_shared_hero_buttons').all();
console.log(JSON.stringify(heroButtons, null, 2));

db.close();