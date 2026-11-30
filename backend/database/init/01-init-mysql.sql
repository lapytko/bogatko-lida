-- MySQL Initialization Script
-- Runs automatically on first container startup

-- Create database with proper charset
CREATE DATABASE IF NOT EXISTS `bogatko_cms`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Use the database
USE `bogatko_cms`;

-- Create strapi user if not exists
CREATE USER IF NOT EXISTS 'strapi'@'%' IDENTIFIED BY 'strapi_secure_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON `bogatko_cms`.* TO 'strapi'@'%';
FLUSH PRIVILEGES;

-- Set session variables for Strapi compatibility
SET GLOBAL sql_mode = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';
SET GLOBAL innodb_large_prefix = ON;
SET GLOBAL innodb_file_format = 'Barracuda';
SET GLOBAL innodb_file_per_table = ON;

-- Optimize InnoDB for Strapi
SET GLOBAL innodb_buffer_pool_size = 1073741824; -- 1GB, adjust based on available RAM
SET GLOBAL innodb_log_file_size = 268435456; -- 256MB
SET GLOBAL innodb_flush_log_at_trx_commit = 2; -- Better performance

-- Log completion
SELECT 'MySQL initialization completed for bogatko_cms' AS message;