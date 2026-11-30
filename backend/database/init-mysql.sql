-- MySQL 8.0 Initialization Script for Strapi 5
-- Run this on first container startup

-- Create database with proper charset
CREATE DATABASE IF NOT EXISTS `bogatko_cms` 
  CHARACTER SET utf8mb4 
  COLLATE utf8mb4_unicode_ci;

-- Create user if not exists
CREATE USER IF NOT EXISTS 'strapi'@'%' IDENTIFIED BY 'strapipassword';

-- Grant privileges
GRANT ALL PRIVILEGES ON `bogatko_cms`.* TO 'strapi'@'%';
FLUSH PRIVILEGES;

-- Set global SQL mode for Strapi compatibility
SET GLOBAL sql_mode = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- InnoDB settings for better performance
SET GLOBAL innodb_large_prefix = ON;
SET GLOBAL innodb_file_format = Barracuda;
SET GLOBAL innodb_file_per_table = ON;

-- Optimize for Strapi workload
SET GLOBAL innodb_buffer_pool_size = 268435456; -- 256MB, adjust based on available RAM
SET GLOBAL innodb_log_file_size = 67108864; -- 64MB