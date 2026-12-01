export default ({ env }) => ({
  head: {
    favicon: '/favicon.ico',
  },
  theme: {
    colors: {
      primary100: '#fef3f2',
      primary200: '#fde8e6',
      primary500: '#e85d4f',
      primary600: '#d14a3d',
      primary700: '#b83d32',
    },
  },
  preview: {
    enabled: true,
    config: {
      allowedOrigins: [env('FRONTEND_URL', 'http://localhost:3000')],
      async handler(uid, { documentId, locale, status }) {
        // The public site is a single page; only homepage/site-setting have a preview.
        if (uid === 'api::homepage.homepage' || uid === 'api::site-setting.site-setting') {
          return env('FRONTEND_URL', 'http://localhost:3000') + '/';
        }
        return undefined;
      },
    },
  },
  serveAdminPanel: true,
  apiToken: {
    salt: env('API_TOKEN_SALT'),
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT'),
    },
  },
  auth: {
    secret: env('ADMIN_JWT_SECRET'),
  },
});