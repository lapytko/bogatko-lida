#!/usr/bin/env node
/**
 * Database Backup Script
 * Usage: npm run db:backup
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

const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const backupDir = path.resolve(__dirname, '../../backups');

if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true });
}

async function backupPostgres() {
  const file = path.join(backupDir, `postgres_${DB_NAME}_${timestamp}.sql`);
  const cmd = `PGPASSWORD="${DB_PASSWORD}" pg_dump -h ${DB_HOST} -p ${DB_PORT} -U ${DB_USER} -d ${DB_NAME} --no-password --verbose > "${file}"`;
  
  console.log(`📦 Backing up PostgreSQL database: ${DB_NAME}`);
  console.log(`📁 Output: ${file}`);
  
  try {
    execSync(cmd, { stdio: 'inherit', shell: true });
    console.log('✅ PostgreSQL backup completed');
    return file;
  } catch (error) {
    console.error('❌ PostgreSQL backup failed:', error.message);
    process.exit(1);
  }
}

async function backupMySQL() {
  const file = path.join(backupDir, `mysql_${DB_NAME}_${timestamp}.sql`);
  const cmd = `mysqldump -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} -p"${DB_PASSWORD}" ${DB_NAME} --single-transaction --routines --triggers > "${file}"`;
  
  console.log(`📦 Backing up MySQL database: ${DB_NAME}`);
  console.log(`📁 Output: ${file}`);
  
  try {
    execSync(cmd, { stdio: 'inherit', shell: true });
    console.log('✅ MySQL backup completed');
    return file;
  } catch (error) {
    console.error('❌ MySQL backup failed:', error.message);
    process.exit(1);
  }
}

async function main() {
  console.log(`🗄️  Database: ${DB_CLIENT}`);
  console.log(`📍 Host: ${DB_HOST}:${DB_PORT}`);
  console.log(`📛 Database: ${DB_NAME}`);
  
  if (DB_CLIENT === 'postgres') {
    await backupPostgres();
  } else if (DB_CLIENT === 'mysql') {
    await backupMySQL();
  } else {
    console.error(`❌ Unsupported database client: ${DB_CLIENT}`);
    process.exit(1);
  }
  
  // Compress
  console.log('🗜️  Compressing...');
  const { execSync: es } = require('child_process');
  es(`gzip -f "${backupDir}/*_${timestamp}.sql"`, { stdio: 'inherit' });
  console.log('✅ Backup compressed');
}

main();