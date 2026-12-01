export default ({ env }) => {
  const client = env('DATABASE_CLIENT', 'postgres');
  
  // SQLite configuration for development (no external DB needed)
  if (client === 'sqlite') {
    return {
      connection: {
        client: 'sqlite',
        connection: {
          filename: env('DATABASE_FILENAME', '.tmp/data.db'),
        },
        useNullAsDefault: true,
      },
      pool: {
        min: env.int('DATABASE_POOL_MIN', 2),
        max: env.int('DATABASE_POOL_MAX', 10),
      },
      migrations: { directory: './database/migrations' },
      debug: env.bool('DATABASE_DEBUG', false),
    };
  }

  // PostgreSQL / MySQL configuration
  return {
    connection: {
      client,
      connection: {
        host: env('DATABASE_HOST', '127.0.0.1'),
        port: env.int('DATABASE_PORT', client === 'postgres' ? 5432 : 3306),
        database: env('DATABASE_NAME', 'bogatko_cms'),
        user: env('DATABASE_USER', 'strapi'),
        password: env('DATABASE_PASSWORD', 'strapi'),
        ssl: env.bool('DATABASE_SSL', false),
        schema: env('DATABASE_SCHEMA', 'public'),
      },
      pool: {
        min: env.int('DATABASE_POOL_MIN', 2),
        max: env.int('DATABASE_POOL_MAX', 10),
      },
      migrations: { directory: './database/migrations' },
      debug: env.bool('DATABASE_DEBUG', false),
    },
  };
};