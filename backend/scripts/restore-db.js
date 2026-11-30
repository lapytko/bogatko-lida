#!/usr/bin/env node
/**
 * Database Restore Script
 * Usage: npm run db:restore -- <backup-file.sql.gz>
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const DB_CLIENT = process.env.DATABASE_CLIENT || 'postgres';
const DB_HOST = process.env.DATABASE_HOST || 'localhost';
const DB_PORT = process.env.DATABASE_PORT || (DB_CLIENT === 'postgres' ? '5432' : '3306');
const DB_NAME = process.env.DATABASE_NAME || 'bogatko_cms';
const DB_USER = process.env.DATABASE_USER || 'strapi';
const DB_PASSWORD = process.env.DATABASE_PASSWORD;

const backupFile = process.argv[2];
const backupDir = path.resolve(__dirname, '../../backups');

if (!backupFile) {
  console.error('❌ Usage: npm run db:restore -- <backup-file.sql.gz>');
  console.log('\nAvailable backups:');
  if (fs.existsSync(backupDir)) {
    const files = fs.readdirSync(backupDir)
      .filter(f => f.endsWith('.sql.gz') || f.endsWith('.sql'))
      .sort()
      .reverse();
    files.forEach(f => console.log(`  ${f}`));
  }
  process.exit(1);
}

const fullPath = path.isAbsolute(backupFile) ? backupFile : path.join(backupDir, backupFile);

if (!fs.existsSync(fullPath)) {
  console.error(`❌ Backup file not found: ${fullPath}`);
  process.exit(1);
}

console.log(`📥 Restoring from: ${fullPath}`);
console.log(`🗄️  Database: ${DB_CLIENT}`);
console.log(`📍 Host: ${DB_HOST}:${DB_PORT}`);
console.log(`📛 Database: ${DB_NAME}`);
console.log('');

async function restorePostgres() {
  // Decompress if needed
  let sqlFile = fullPath;
  if (fullPath.endsWith('.gz')) {
    console.log('🗜️  Decompressing...');
    sqlFile = fullPath.replace('.gz', '');
    execSync(`gunzip -c "${fullPath}" > "${sqlFile}"`, { stdio: 'inherit' });
  }
  
  const cmd = `PGPASSWORD="${DB_PASSWORD}" psql -h ${DB_HOST} -p ${DB_PORT} -U ${DB_USER} -d ${DB_NAME} -f "${sqlFile}"`;
  
  console.log('🔄 Restoring PostgreSQL...');
  try {
    execSync(cmd, { stdio: 'inherit', shell: true });
    console.log('✅ PostgreSQL restore completed');
  } catch (error) {
    console.error('❌ PostgreSQL restore failed:', error.message);
    process.exit(1);
  } finally {
    // Clean up temp file
    if (fullPath.endsWith('.gz') && fs.existsSync(sqlFile)) {
      fs.unlinkSync(sqlFile);
    }
  }
}

async function restoreMySQL() {
  // Decompress if needed
  let sqlFile = fullPath;
  if (fullPath.endsWith('.gz')) {
    console.log('🗜️  Decompressing...');
    sqlFile = fullPath.replace('.gz', '');
    execSync(`gunzip -c "${fullPath}" > "${sqlFile}"`, { stdio: 'inherit' });
  }
  
  const cmd = `mysql -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} -p"${DB_PASSWORD}" ${DB_NAME} < "${sqlFile}"`;
  
  console.log('🔄 Restoring MySQL...');
  try {
    execSync(cmd, { stdio: 'inherit', shell: true });
    console.log('✅ MySQL restore completed');
  } catch (error) {
    console.error('❌ MySQL restore failed:', error.message);
    process.exit(1);
  } finally {
    if (fullPath.endsWith('.gz') && fs.existsSync(sqlFile)) {
      fs.unlinkSync(sqlFile);
    }
  }
}

async function main() {
  if (DB_CLIENT === 'postgres') {
    await restorePostgres();
  } else if (DB_CLIENT === 'mysql') {
    await restoreMySQL();
  } else {
    console.error(`❌ Unsupported database client: ${DB_CLIENT}`);
    process.exit(1);
  }
}

main();