-- PostgreSQL Initialization Script
-- Runs automatically on first container startup

-- Create database with proper encoding
SELECT 'CREATE DATABASE bogatko_cms' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'bogatko_cms')\gexec

-- Connect to the database
\c bogatko_cms;

-- Set default search path
SET search_path TO public;

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create strapi user if not exists
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'strapi') THEN
        CREATE ROLE strapi WITH LOGIN PASSWORD 'strapi_secure_password';
    END IF;
END
$$;

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE bogatko_cms TO strapi;
GRANT ALL ON SCHEMA public TO strapi;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO strapi;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO strapi;

-- Set default privileges for future objects
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO strapi;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO strapi;

-- Optimize for Strapi
SET GLOBAL synchronous_commit = off; -- Better performance, slight durability trade-off

-- Log completion
DO $$
BEGIN
    RAISE NOTICE 'PostgreSQL initialization completed for bogatko_cms';
END
$$;